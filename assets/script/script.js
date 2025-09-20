const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('header ul');
hamburger.addEventListener('click', function() {
    let first  = this.firstElementChild; 
    let last   = this.lastElementChild; 
    let middle = this.firstElementChild.nextElementSibling; 

    first.classList.toggle('active')
    last.classList.toggle('active')
    middle.classList.toggle('active')
    menu.classList.toggle('active')
})

const playStoreComments = [
    {
        stars: 5, 
        users: 'jae chang', 
        messg: 'Wow I am thoroughly impressed. The game play is smooth and engaging! The level of design is clever and offers a balance of challenge and reward!',
        img: './assets/image/c_img1.webp',
        date: 'October 17, 2023'
    },
    {
        stars: 5, 
        users: 'Jamie Bracegirdle', 
        messg: 'Fantastic latest game from Studio drill team. If you enjoyed Homeless Demon King you will love this game. Good to get back to the idle games again. Hopefully the ranking dungeons will make a return in future updates.',
        img: './assets/image/c_img2.webp',
        date: 'October 4, 2023',
    },
    {
        stars: 5, 
        users: 'Dinohocage', 
        messg: 'I really like this game the characters word was funny and make me feel good.',
        img: './assets/image/c_img3.webp',
        date: 'August 6, 2024'
    },
    {
        stars: 5, 
        users: 'Valiant Dcruz', 
        messg: 'I love the theme the graphics are great and purchases are extremely cheap',
        img: './assets/image/c_img4.webp',
        date: 'March 25, 2024'
    },
    {
        stars: 5, 
        users: 'OneNut', 
        messg: 'Love the game !!!!',
        img: './assets/image/c_img5.webp',
        date: 'November 12, 2024'
    },
]

const appStoreComments = [
    {
        stars: 5, 
        users: 'Colorado jappy', 
        messg: 'Best mobile game ever👍 love my chicken hero',
        date: '10/15/2023',
        title: '100% Recommend!', 
    },
    {
        stars: 5, 
        users: 'mbimoad', 
        messg: 'The best game ever',
        date: '12/09/2024',
        title: 'Recommended for us', 
    },
    {
        stars: 5, 
        users: 'Raven Blanquera', 
        messg: 'Please make it playing offline',
        date: '29/04/2024',
        title: 'Good Game', 
    },
]

let playstore = playStoreComments.map(item => playtoreCards(item)).join(''); 
let appstores = appStoreComments.map(item => appStoreCards(item)).join(''); 

const pscards = document.querySelector('.playstore-cards')
const apcards = document.querySelector('.appstore-cards')
pscards.innerHTML = playstore;
apcards.innerHTML = appstores;
apcards.classList.add('hide')

$('.playstore-cards').owlCarousel({
    loop:true,
    margin:20,
    nav:true,
    responsive:{
        0:{
            items:1
        },
        767:{
            items:2
        },
        1000:{
            items:3
        }
    }
})
$('.appstore-cards').owlCarousel({
    loop:true,
    margin:20,
    nav:true,
    responsive:{
        0:{
            items:1
        },
        767:{
            items:2
        },
        1000:{
            items:3
        }
    }
})


const active = document.querySelector('.btn.active'); 

const btns = document.querySelectorAll('.btn'); 
let tmp = active; 
btns.forEach(item => item.addEventListener('click', function(e) {
    if(tmp != null) tmp.classList.remove('active'); 
    item.classList.add('active');


    if(item.innerText.toUpperCase() == "APPSTORE") {
        pscards.classList.add('hide');
        apcards.classList.remove('hide');
    } else {
        pscards.classList.remove('hide');
        apcards.classList.add('hide');
    }

    tmp = item;
}))


function createStars(playstore) {
    let stars = ""; 
    if(playstore) {
        stars = `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_11_301)">
                                <path d="M15 5.28409V6.57955H14.3523V7.22727H13.7045V7.875H13.0568V8.52273H12.4091V9.17045H11.7614V12.4091H12.4091V15H11.1136V14.3523H9.81818V13.7045H8.52273V13.0568H7.22727V13.7045H5.93182V14.3523H4.63636V15H3.34091V12.4091H3.98864V9.17045H3.34091V8.52273H2.69318V7.875H2.04545V7.22727H1.39773V6.57955H0.75V5.28409H5.28409V3.98864H5.93182V2.69318H6.57955V1.39773H7.22727V0.75H8.52273V1.39773H9.17045V2.69318H9.81818V3.98864H10.4659V5.28409H15Z" fill="#0FB861"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_11_301">
                                <rect width="15" height="15" fill="white"/>
                                </clipPath>
                                </defs>
                            </svg>`;
    } else {
        stars = `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_11_303)">
<path d="M15 5.28409V6.57955H14.3523V7.22727H13.7045V7.875H13.0568V8.52273H12.4091V9.17045H11.7614V12.4091H12.4091V15H11.1136V14.3523H9.81818V13.7045H8.52273V13.0568H7.22727V13.7045H5.93182V14.3523H4.63636V15H3.34091V12.4091H3.98864V9.17045H3.34091V8.52273H2.69318V7.875H2.04545V7.22727H1.39773V6.57955H0.75V5.28409H5.28409V3.98864H5.93182V2.69318H6.57955V1.39773H7.22727V0.75H8.52273V1.39773H9.17045V2.69318H9.81818V3.98864H10.4659V5.28409H15Z" fill="#FFAA4E"/>
</g>
<defs>
<clipPath id="clip0_11_303">
<rect width="15" height="15" fill="white"/>
</clipPath>
</defs>
</svg>
`;
    }

    return stars
}


function appStoreCards(item) {
    let stars = ""; 
    for(let i=1; i<=item.stars; i++) stars += createStars(false); 


    return `<div class="appstore-card">
                    <div class="appstore-card-info">
                        <div class="stars">
                            ${stars}
                        </div>
                        <span>${item.users}, ${item.date}</span>
                    </div>

                    <div class="bottom">
                        <h5>${item.title}</h5>
                        <p>${item.messg}</p>
                    </div>
                </div>`; 
}


function playtoreCards(item) {
    let stars = ""; 
    for(let i=1; i<=item.stars; i++) stars += createStars(true); 

    return `<div class="playstore-card">
                    <div class="playstore-card-info">
                        <img src="${item.img}">
                        <p>${item.users}</p>
                    </div>
    
                    <div class="stars">
                        <div class="playstore-card-stars">
                            ${stars}        
                        </div>
                        <span>${item.date}</span>
                    </div>
                    <p>${item.messg}</p>
    </div>`;
}



console.log("kesini")


const closetrailer = document.querySelector('.closetrailer'); 
const trailer = document.querySelector('.watch-trailer'); 
const videotrailer = document.querySelector('.watch-trailer video'); 
closetrailer.addEventListener('click', function() {
    videotrailer.removeAttribute('autoplay');
    videotrailer.pause(); 
    trailer.classList.add('hide'); 
})


const btnwatch = document.querySelectorAll('.btnwatch'); 
btnwatch.forEach(item => item.addEventListener('click', function() {
    trailer.classList.remove('hide'); 
    videotrailer.setAttribute('autoplay', true);
    videotrailer.load(); 
    videotrailer.play();
}))


const menulist = document.querySelectorAll('header ul li a'); 
menulist.forEach(item => item.addEventListener('click', function(e) {
    e.preventDefault(); 
    let id = item.dataset.id; 
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}))

const play = document.querySelector('button.play'); 
play.addEventListener('click', function() {
    let id = this.dataset.id; 
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
})
const explore = document.querySelector('button.explore'); 
explore.addEventListener('click', function() {
    let id = this.dataset.id; 
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
})