const main = document.getElementById('main');
const products = Array.from(main.firstElementChild.firstElementChild.nextElementSibling.children);

const cart = Array.from(main.firstElementChild.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling.children);
console.log(products);

products.forEach(product => {
    product.addEventListener('click', () => {

        const div = document.createElement('div');
        const productName = document.createElement('h6');
        const price = document.createElement('small');

        productName.innerText = product
        .firstElementChild
        .nextElementSibling
        .firstElementChild
        .innerText;

        console.log(product   
            .firstElementChild
            .nextElementSibling
            .firstElementChild
            .innerText)
   
        div.classList.add('bg-blue-400', 'p-10');
        div.append(productName);
        console.log(div);

            


    })
});