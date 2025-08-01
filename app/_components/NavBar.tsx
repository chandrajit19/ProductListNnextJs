import Link from "next/link";

const NavBar=()=>{

   return(<>
            <section className="container mx-auto p-5 bg-gray-800 text-white ">
                <Link href={"/"} >Home</Link>
                <Link href={"/products"} className="ml-4">Products</Link>
      
            </section>
   </>)
}
export default NavBar;