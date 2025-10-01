

// Function that calculates discounts
function disCalculator(price, customerType, isFirstPurchase) {
    let disc = 0;

    if (customerType === "student") {
        discount = 0.10; // Extra 5%

    } else if (customerType === "senior") {
        discount = 0.15; // Extra 15%

    } else if (customerType === "employee") {
        discount = 0.20; // Extra 20%

    }

    if (isFirstPurchase){
        disc = disc + 0.05  // Extra 5%

    }
    // Show my final price
    let finPrice = price * (1 - disc);
    return {
        originalPrice: price,
        discountPercent: (discount * 100).toFixed(0),
        finPrice: finPrice.toFixed(2)
    };
}

let result = disCalculator(500, "employee", true);

console.log("Price calculation:");
console.log(`Original: N${result.originalPrice}`);
console.log(`Discount: N${result.discountPercent}%`);
console.log(`Final price: N${result.finPrice}`)

