const {test,expect}=require('@playwright/test')
test("My First Test",async function({page}) {
    expect(12).toBe(12)
})

test.skip("My First Test2",async function({page}) {
    expect(52).toBe(58)
})

test("My First Test3",async function({page}) {
    expect(2.0).toBe(2.0)
})

test("My Fourth Test4",async function({page}){
    expect("Balvinder Singh").toContain("Singh")
    expect(true).toBeTruthy()

})

test("My Five Test5",async function({page}){
  //  expect("Balvinder Singh").toContain("Singh")
    expect(false).toBeFalsy()

})


test("My Six Test5",async function({page}){
  //  expect("Balvinder Singh").toContain("Singh")
    expect("Balvinder Singh".includes("Singh")).toBeTruthy()

})