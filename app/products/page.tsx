import Link from "next/link";
import { ObjType } from "../type";


const ProductsPage = async () => {
   let dataArr: ObjType[] = [];
   try {
         const URL = `https://fakestoreapi.com/products`;
         const res = await fetch(URL);
         if (!res.ok) {
           throw new Error("Something went wrong!");
         }
         dataArr = await res.json();
   } catch (error) {
       if (error instanceof Error) {
          return <p>Error: {error.message}</p>;
       }
   }   
   return(<>
          <section className="container mx-auto p-5">
            <h2 className="my-7 text-2xl">Products</h2>
            <p>List of products will be displayed here.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
              { dataArr.map((obj:ObjType)=>{
                   return( 
                       <div className="bg-amber-950 p-2 w-[200px] max-h-[400px] rounded" key={obj.id}>
                        <Link href={`/productDetails/${obj.id}`}>
                             <p>Name: {obj.title}</p>
                             <img src={obj.image} alt={obj.title} className="my-2 max-w-[80%] h-auto mx-auto"/>
                             <p>${obj.price}</p>
                        </Link>

                       </div>
                   )
              })}
            </div>
          </section>
   </>)
}
export default ProductsPage;