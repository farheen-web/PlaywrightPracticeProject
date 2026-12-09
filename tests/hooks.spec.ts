
import{ test, Page } from '@playwright/test'
//hooks means before (setup) and after (teardown): 4 hooks are available in PW
//beforeAll() means run before all test case

//beforeAll() runs once before all tests in this file
test.beforeAll(async() => {
    console.log('Before All - connect to the DB');

});

//Run Before each test
test.beforeEach(async() => {
    console.log('Before EACH - log in to application');

});

//Run after each test
test.afterEach(async() => {
    console.log('After EACH - log out to application');

});

//afterAll() runs once before all tests in this file
test.afterAll(async() => {
    console.log('After All - disconnect from the DB');

});

test('title test hooks' , ({page})=>{
console.log('title test');

});

test('url test hooks' , ({page})=>{
console.log('url test');

});

test('payment test hooks' , ({page})=>{
console.log('payment test');

});

test('cart test hooks' , ({page})=>{
console.log('cart test');

});
