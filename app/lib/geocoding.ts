export type GeocodingResult={
  provider:"photon";
  providerId:string;
  displayName:string;
  fullLabel:string;
  latitude:number;
  longitude:number;
};

type PhotonFeature={
  geometry:{type:"Point";coordinates:[number,number]};
  properties:{name?:string;city?:string;district?:string;county?:string;state?:string;country?:string;countrycode?:string;osm_type?:string;osm_id?:number|string};
};
type PhotonResponse={features:PhotonFeature[]};
const cache=new Map<string,GeocodingResult[]>();

export async function searchLocations(query:string,signal?:AbortSignal):Promise<GeocodingResult[]>{
  const normalized=query.trim().toLocaleLowerCase();
  if(normalized.length<3)return[];
  const cached=cache.get(normalized);if(cached)return cached;
  const url=new URL("https://photon.komoot.io/api/");url.searchParams.set("q",query.trim());url.searchParams.set("limit","6");url.searchParams.set("lang","en");
  const controller=new AbortController();
  const cancel=()=>controller.abort();
  if(signal?.aborted)throw new DOMException("Search cancelled","AbortError");
  signal?.addEventListener("abort",cancel,{once:true});
  const timeout=setTimeout(()=>controller.abort(),6000);
  let response:Response;
  try{
    response=await fetch(url,{signal:controller.signal,headers:{Accept:"application/geo+json,application/json"}});
    // Read the body within the same timeout, too.
    const body=await response.text();
    response=new Response(body,{status:response.status,headers:response.headers});
  }catch(reason){
    if(signal?.aborted)throw new DOMException("Search cancelled","AbortError");
    throw new Error(controller.signal.aborted?"Location search took too long. Please try again.":"Could not connect to location search. Please try again.");
  }finally{clearTimeout(timeout);signal?.removeEventListener("abort",cancel)}
  if(!response.ok){if(response.status===429)throw new Error("Location search is busy. Please wait a moment and try again.");throw new Error("Location search is temporarily unavailable.")}
  const data=await response.json() as PhotonResponse;
  const results=data.features.filter(feature=>feature.geometry?.type==="Point"&&Number.isFinite(feature.geometry.coordinates?.[0])&&Number.isFinite(feature.geometry.coordinates?.[1])&&feature.geometry.coordinates[0]>=-180&&feature.geometry.coordinates[0]<=180&&feature.geometry.coordinates[1]>=-90&&feature.geometry.coordinates[1]<=90).map(feature=>{
    const properties=feature.properties||{};const name=properties.name||properties.city||properties.state||properties.country||"Unnamed place";
    const context=[properties.district,properties.city!==name?properties.city:undefined,properties.county,properties.state,properties.country].filter((value,index,array)=>value&&array.indexOf(value)===index) as string[];
    return{provider:"photon" as const,providerId:`${properties.osm_type||"osm"}:${properties.osm_id||`${feature.geometry.coordinates[0]},${feature.geometry.coordinates[1]}`}`,displayName:name,fullLabel:context.length?context.join(", "):name,longitude:feature.geometry.coordinates[0],latitude:feature.geometry.coordinates[1]};
  });
  cache.set(normalized,results);return results;
}
