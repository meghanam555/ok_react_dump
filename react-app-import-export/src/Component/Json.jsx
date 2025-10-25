import Data from"../assets/Data.json";
export function Json(){
    return(
        <div>
            {
                Data.products.map((data)=>(
                    <div>
                    <p>the product name is : {data.name}</p>
                    <p>the product brand is : {data.brand}</p>
                    </div>
                ))
            }
        </div>
    )
}