function capitalizeWords(text) {
  let sozler = text.split(" ");
  let netice = "";

  for (let i = 0; i < sozler.length; i++) {
    let soz = sozler[i];
    let yeniSoz = soz[0].toUpperCase() + soz.slice(1);
    netice = netice + yeniSoz;

    if (i < sozler.length - 1) {
      netice = netice + " ";
    }
  }

  return netice;
}

let metn1 = "adinizi daxil edin zehmet olmasa";
console.log(capitalizeWords(metn1));

// 2nci tapsiriq

function Number(phone) {
  if (phone.length !== 11) {
    return false;
  }

  if (phone[0] === "+" && phone[1] === "7") {
    return true;
  }

  return false;
}


let nomre1 = "+7123456789";
let nomre2 = "+8123456789";

console.log( Number(nomre1)); 
console.log( Number(nomre2)); 

// ucuncu tapsiriq

function numCounter(long){
   let result = long.replace(/[.]/g, "");
let textLength = result.length;
return textLength;
}


let textLength = numCounter("I am learning JavaScript")
console.log(textLength);