
/*let promise=new Promise(function(resolve,reject){

})*/

const promise=Promise.resolve("Hello welcome to obsqura")
promise.then(message=>{
    console.log(message)
})

//then is used for fullfilled sceanrio.IF there is error then we use catch

