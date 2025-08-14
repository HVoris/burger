let products = [
    {
        id: 1,
        name: 'Crazy',
        price: 31000,
        img: 'images/products/burger-1.png',
        quantity: 0,
        get totalSum() {
            return this.price * this.quantity
        }
    },
    {
        id: 2,
        name: 'Light',
        price: 26000,
        img: 'images/products/burger-2.png',
        quantity: 0,
        get totalSum() {
            return this.price * this.quantity
        }
    },
    {
        id: 3,
        name: 'CheeseBurger',
        price: 29000,
        img: 'images/products/burger-3.png',
        quantity: 0,
        get totalSum() {
            return this.price * this.quantity
        }
    },
    {
        id: 4,
        name: 'dBurger',
        price: 24000,
        img: 'images/products/burger-4.png',
        quantity: 0,
        get totalSum() {
            return this.price * this.quantity
        }
    },
    {
        id: 5,
        name: 'Big burger',
        price: 47000,
        img: 'https://www.gazeta.uz/media/img/2017/10/rr0FZu15072899709337_b.jpg',
        quantity: 0,
        get totalSum() {
            return this.price * this.quantity
        }
    },

]

const wrapperList = document.querySelector('.wrapper__list')


function renderProducts() {

    products.forEach((item) => {
        let { id, name, price, img } = item

        wrapperList.innerHTML += `<div class="wrapper__list-card" id="${id}">
                <p class="wrapper__list-count"></p>
                <img class="wrapper__list-image" src="${img}" alt="">
                <h3 class="wrapper__list-title">${name}</h3>
                <div class="wrapper__list-sub">
                    <p class="wrapper__list-text">${price}сум</p>
                    <button class="wrapper__list-btn"><img src="images/sell-icon.svg" alt=""></button>
                </div>
            </div>`
    })


}
renderProducts()


const btns = document.querySelectorAll('.wrapper__list-btn')
const basketBtn = document.querySelector('.wrapper__navbar-btn')
const basket = document.querySelector('.wrapper__navbar-basket')
const basketClose = document.querySelector('.wrapper__navbar-close')
const basketTotalCount = document.querySelector('.wrapper__navbar-count')
const basketTotalPrice = document.querySelector('.wrapper__navbar-totalprice')
const basketList = document.querySelector('.wrapper__navbar-checklist')

let korzina = []

basketBtn.addEventListener('click', () => basket.classList.add('active'))
basketClose.addEventListener('click', () => basket.classList.remove('active'))

btns.forEach((btn) => {
    btn.addEventListener('click', () => addQuantity(btn))
})

function addQuantity(btn) {
    // closest() - встроенный метод который подключается к указаному ближашему родителю элемента
    // getAttribute() - получает значение указаного атрибута
    let card = btn.closest('.wrapper__list-card')
    let id = card.getAttribute('id')

    let burger = products.find((item) => item.id == id)
    if (burger.quantity < 10) {
        burger.quantity++
    } else {
        alert('Нельзя заказать больше 10 бургеров')
        return
    }

    addToKorzina(burger)
    amountAndSum()
    addBasketList()
}

function addToKorzina(burger) {
    if (burger.quantity > 0) {
        if (!korzina.includes(burger)) {
            korzina.push(burger)
        }
    }
}

function amountAndSum() {
    basketTotalPrice.innerHTML = totalPrice()
    let amount = totalAmount()
    if (amount > 0) {
        basketTotalCount.classList.add('active')
        basketTotalCount.innerHTML = amount
    } else {
        basketTotalCount.classList.remove('active')
        basketTotalCount.innerHTML = ''
    }

}

function totalAmount() {
    let sum = 0
    products.forEach((product) => {
        sum += product.quantity
    })
    return sum
}

function totalPrice() {
    let sum = 0
    products.forEach((product) => {
        sum += product.totalSum
    })
    return sum + 'сумм'
}

function addBasketList() {
    basketList.innerHTML = ''
    korzina.forEach((burger) => {
        basketList.innerHTML += `<div class="navbar__item">
            <div class="navbar__item-left">
                <img src="${burger.img}" alt="">
                <div class="navbar__item-left-info">
                    <p class="navbar__item-left-name">${burger.name}</p>
                    <p class="navbar__item-left-price">${burger.price} сум</p>
                </div>
            </div>
            <div class="navbar__item-right">
                <button data-symbol="-"  class="navbar__item-btn">-</button>
                <span class="navbar__item-count">${burger.quantity}</span>
                <button data-symbol="+"  class="navbar__item-btn">+</button>
            </div>
        </div>`
    })
}


window.addEventListener('click', (event) => {
    if (event.target.classList.contains('navbar__item-btn')) {
        let name = event.target.closest('.navbar__item').querySelector('.navbar__item-left-name').innerHTML
        let burger = products.find((product) => product.name == name)
        if (event.target.getAttribute('data-symbol') == '+') {
            burger.quantity++
        } else {
            burger.quantity--
        }
        korzina = korzina.filter((product) => product.quantity > 0)
        addBasketList()
        amountAndSum()
    }
})


function printNumbers(n = 1) {
    if (n > 100) return;

    const h1 = document.querySelector("h1");
    h1.textContent = (n === 100) ? n + " lvl" : n;
    h1.style.display = "flex";
    h1.style.justifyContent = "center";
    h1.style.alignItems = "center";

    // Меняем цвет текста сразу
    h1.style.color = getRandomColor();
    h1.style.background = getRandomColor();

    setTimeout(() => printNumbers(n + 1), 100);
}

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

printNumbers(); // Запуск



