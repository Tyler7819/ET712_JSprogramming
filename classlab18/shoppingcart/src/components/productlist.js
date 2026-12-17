import '../App.css'
import apple from '../images/apple.png'
import orange from '../images/orange.png'
import grape from  '../images/grape.png'

// create a list of products with metadata
const products = [
    {id:1, name:"Apple", price:1, was: 2.5, image: apple},
    {id:2, name:"Grape", price:1.5, was: 2.8, image: grape},
    {id:3, name:"Orange", price:3, was: 5.0, image: orange}
]

const Productlist = ({ addToCart }) => {
    return(
        <>
            <h2 className='producttitle'>Products</h2>
            <section className='cardcontainer'>
                {
                    products.map((product)=>{
                    return(
                        <article key={product.id} className='card'>
                            <img src={product.image} alt={product.name} />
                            <h3 className='productname'>{product.name}</h3>
                            <p className='productprice'>
                                <s>${product.was.toFixed(2)}</s>
                                <span>${product.price.toFixed(2)} / lb</span>
                            </p>
                            <button
                                type='button'
                                className='btn_addcard'
                                onClick={() => addToCart(product)}
                                aria-label={`Add ${product.name} to cart`}
                            >
                                Add to Cart
                            </button>
                        </article>
                      )
                    })
                }
            </section>
        </>
    )
}

export default Productlist
