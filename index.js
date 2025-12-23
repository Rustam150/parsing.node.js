// import cherio from 'cherio';
// import chalk from  'chalk';
// import arrayFromLength from './pars';


// const SITE = 'https://auto.ru/catalog/cars/?page=';
// const page = 10;

// (async function main() {
//     try {
//         for(const page of arrayFromLength(8)){
//             const url = `${SITE}${page}`

//             const pageContent = await getPageContent(url)
//         }
//     } catch (error) {
//         console.log(error);
//         console.log(error.message);
        
//     }
// })()


(async function () {
    try {
        let url = 
        "https://api.rss2json.com/v1/api.json?rss_url=https://www.vedomosti.ru/rss/rubric/business"; 
        let information;
        let respons = await fetch(url).then(respons => respons.json()).then(info => {
            information = info.items; 
            const newInfo = info.items.map((item) => { 
                return item;
            });
            console.log(newInfo);
        });
    
        console.log(information[0]);
    } catch (error) {
        console.log(error);
        console.log(error.message);
    }
})();