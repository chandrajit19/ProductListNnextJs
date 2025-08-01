"use client"
import { use, useEffect, useState } from "react";
import { type ObjType } from "@/app/type";
const ProductDetails=({params}:{params:Promise<{id:number}>})=>{
   const {id}=use (params);
  const [data, setData] = useState<ObjType[]>([])
   useEffect(() => {
      const getData = async () => {
         const URL = `https://fakestoreapi.com/products`;
         const res = await fetch(URL);
         const dataArr = await res.json();
         setData(dataArr)
         if (!res.ok) {
            throw new Error("Something went wrong!");
         }
      };
      getData();
   }, []);
         
  const filterdObj=data.filter((obj)=>{
       if(obj.id===Number(id)){
         return obj
       }
   })
console.log(filterdObj)
   return(<>               <section className="container mx-auto p-5">
                      <h2 className="my-7 text-2xl">Product details</h2>
                      <section className="grid grid-cols-1 md:grid-cols-2 mb-80 max-h-[400px] w-[70%] gap-8 mx-auto" >
                             <div>
                                <img src={filterdObj[0]?.image} alt={filterdObj[0]?.title} />
                             </div>
                             <div className="leading-8 text-xl flex flex-col justify-center">
                                 <h3>{filterdObj[0]?.title}</h3>
                                 <p>{filterdObj[0]?.description}</p>
                                 <p>Category: {filterdObj[0]?.category}</p>
                                 <p>Price: ${filterdObj[0]?.price}</p>
                                 <p>Rating: {filterdObj[0]?.rating.rate} ({filterdObj[0]?.rating.count} reviews)</p>
                             </div>
                      </section>
               </section>
   </>)
}
export default ProductDetails;