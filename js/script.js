'use strict';

class URLParser {
    constructor(urlAddress) {
        this.url = new URL(urlAddress)
    }

    get protocol(){
        return this.url.protocol;
    }

    get hostname(){
        return this.url.hostname;
    }

    get path(){
        return this.url.pathname;
    }

    get queryParams(){
        return Object.fromEntries(this.url.searchParams)
    }
}

const parser = new URLParser("https://example.com/products/item?search=book&page=2");

console.log('protocol: ', parser.protocol);
console.log('hostname: ', parser.hostname);
console.log('path: ', parser.path);
console.log('queryParams: ', parser.queryParams);

const parser2 = new URLParser("https://www.google.com/search?q=Carnilove+Cat+Sterilised+2%D0%BA%D0%B3+%D0%BA%D0%BE%D1%80%D0%BC+%D0%B4%D0%BB%D1%8F+%D1%81%D1%82%D0%B5%D1%80%D0%B8%D0%BB%D1%96%D0%B7%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%85+%D0%BA%D1%96%D1%88%D0%BE%D0%BA+(%D1%8F%D0%B3%D0%BD%D1%8F+%D1%96+%D0%BA%D0%B0%D0%B1%D0%B0%D0%BD)&sourceid=chrome&ie=UTF-8");

console.log('protocol: ', parser2.protocol);
console.log('hostname: ', parser2.hostname);
console.log('path: ', parser2.path);
console.log('queryParams: ', parser2.queryParams);
