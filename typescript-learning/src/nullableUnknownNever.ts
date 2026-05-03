const discountCalculator=(input:unknown)=>{
    if(typeof input=== "number"){
        const discountedPrice=input*0.1
        console.log(discountedPrice)
    }
    if(typeof input === "string"){
        const discountedPrice =input.split(" ")
        const [discountedAmount] =discountedPrice
        console.log(Number(discountedAmount)*0.1)
    }
    else{
        console.log("wrong Input")
    }
}

discountCalculator(100)

discountCalculator("100 Taka")


// void or never

const throwError=(msg:string):never=> {
    throw new Error(msg)

}
throwError("this is an error")