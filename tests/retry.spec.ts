import{ test, Page, expect } from '@playwright/test'

// can we override retry?
//yes we can in describe block

test.describe('Search relsted test cases', () => {
test.describe.configure({retries:2});

    test('Search product test' , ({})=>{
        console.log('title test');
        expect(1).toBe(2);
    });

    test('login forgot pwd test ' , ({})=>{
    console.log('url test');

    });

});

//wait, sync, element present, glitch, page issue, browser issue 
test('Search product test' , ({})=>{
        console.log('title test');
        expect(1).toBe(2);
    });
