
import{Browser, test, Page, chromium, expect} from '@playwright/test'
/// howe to create tags, annotations
//tag happens with @
//sanity, smoke, regression, login, search, payment, P1

//command : npx playwright test tests/tags.spec.ts --grep "@P1" : just change @P1 with @sanityor @regression or @smoke

test('title test @sanity', async({})=>{
    console.log('title test');

});

test('URL test @regression', async({})=>{
    console.log('url test');

});

test('login test @regression', async({})=>{
    console.log('login test');

});
test('payment test @sanity @P1', async({})=>{
    console.log('Payment test');

});

//PW 1.45+ onwards

test('hopme page test', {tag:'@home'}, async({})=>{
    console.log('title test');

});

test('home page extra test', { tag: ['@home', '@sanity'] }, async({})=>{
    console.log('home page test');

});

//annotation: give some extra information in key and value pair
//we can use annotation in the form of test

//single or multiple annotation

test('Cart page Annotation test', {
    annotation: [
    { type: 'issue',// or bugor anything your can give or bug num 101, customer issues
     description: 'https://jira.abc.com/BUG-123'},
     {type: ' issue2', description: 'issues 2 tthis test is getting failed 4 out of 10 times....'}
    ]
},
async ({}) => {
console.log('cart page test with bug 123');

});


test('Annotation with tag test', {
    tag:['@cart', '@regression'],
    annotation: [
    { type: 'issue',// or bugor anything your can give or bug num 101, customer issues
     description: 'https://jira.abc.com/BUG-123'},
     {type: ' issue2', description: 'issues 2 tthis test is getting failed 4 out of 10 times....'}
    ]
},
async ({}) => {
console.log('cart page test with bug 123');

});