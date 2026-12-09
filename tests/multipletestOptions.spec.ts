import{ test, Page } from '@playwright/test'

test('title test hooks' , ({page})=>{
console.log('title test');

});

test.skip('url test hooks' , ({page})=>{
console.log('url test');

});

test('payment test hooks' , ({page})=>{
    test.fixme();//known issues, will fix it later
console.log('payment test');

});

test('cart test hooks' , ({page})=>{
    test.fail();//this particular test is expected to fail- know bug, deliberately expected to fail
console.log('cart test');

});


// test groups
test.describe('Login related test cases', () => {

    test('Login test' , ({})=>{
    console.log('title test');

    });

    test('login forgot pwd test ' , ({})=>{
    console.log('url test');

    });

});

//parallel mode
//AAA pattern
//isolation mode
//No dependency
//independent

//CRUD:
//test case 1
//create a user, id=123
//get the user, id=123
//delete the user, id=123
//get the user, id = 123

//test case 2
//create a user, id=123
//get the user, id=123
//update the user, id=123
//get the user, id = 123



