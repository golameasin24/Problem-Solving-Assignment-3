
//number one
function newPrice(currentPrice , discount ) {
        let  output1 = 0;
        let output2 = " ";
       let dis =  (currentPrice * discount ) / 100;
        let  discountPrice = dis.toFixed (3)
        let price = currentPrice - discountPrice ;
        output1 = price.toFixed (3)

        if (  typeof currentPrice === "string" || typeof discount === "string"  ) {

            return "Invalid"
            
        }

         
            if (  discount < 0 || discount > 100) {

            output1 = 0;
            
        }



        return output1;

}

//number two
function validOtp(otp) {

    
    if (typeof otp !== "string" || otp.length < 8) {
        return false;
    }

    
    if (!otp.startsWith ("ph")) {
        return false;
    }

    return true;
}


//number three
 /*function signature/sample */
function finalScore (omr) {

   if (typeof omr !== "object" || omr === null) { 
      return "Invalid";
   }
 



      let sum =   omr.right + omr.wrong + omr.skip ;
      if (sum !==100){
           return "Invalid"
      }

      let rightAns = omr.right * 1;
      let wrongAns = rightAns -  (omr.wrong * 0.5)
      let totalScore = wrongAns
      let finalNumber = Math.round (totalScore)

      return finalNumber;
}


// number four 
function gonoVote(array) {

     let haArr = [];
     let naArr = [];
    if (typeof array !== "object" ||  array.length === 0 ) {

        return "Invalid"
    }
    for (let word of array) {

         if (word === "ha") {

             haArr.push (word)
         }else {

            naArr.push (word)
         }
    }
    

     if (haArr.length > naArr.length) {

        return true 
     }else if (haArr.length === naArr.length) {

        return "equal"
     }else if (haArr.length < naArr.length){

        return false
     }else {

        false
     }


     
}


//number five
function analyzeText(str) {

    if (typeof str !== "string" ||  str === "") {
        return "Invalid"
    }


     
     let totalLetter = 0;
     let bigest = " ";
     let splt = str.split (' ')
    let sentence = splt.join('')

    for (let i = 0; i < sentence.length; i ++ ) {
         totalLetter = i + 1;
         
    }
     
    for (let word of splt ) {

          if (word.length > bigest.length) {

               bigest = word
          }
    }

    return {

         longwords : bigest,
         token : totalLetter
    }
}


  

  










