console.log("------Bài 1: Xử lý bảng giá----------")
// Bài 1: Xử lý bảng giá
// Cho mảng giá sản phẩm (đơn vị: nghìn đồng):
//
const prices = [120, 45, 300, 80, 15, 250, 60];
// Yêu cầu: Mỗi câu chỉ dùng 1 phương thức phù hợp.
//
// 1. Dùng map tạo mảng mới với giá đã tăng 10%.

const addTenPercent = price => price * 110 / 100
const increasedPrices = prices.map(addTenPercent)
console.log("1. ",increasedPrices)

// 2. Dùng filter lấy các giá từ 100 trở lên.
const isExpensive = price => price >= 100
console.log("2. ",prices.filter(isExpensive))

//
// 3. Dùng reduce tính tổng tất cả các giá.
const total = prices.reduce((sum, price) => sum + price, 0)
console.log("3. ",total)

// 4. Dùng find tìm giá đầu tiên nhỏ hơn 50.
console.log("4. ",prices.find((price) => price < 50))

// 5. Dùng findIndex tìm vị trí của giá đầu tiên lớn hơn 200.
console.log("5. ",prices.findIndex(price => price > 200))

// 6. Dùng some kiểm tra có giá nào lớn hơn 500 không.
console.log("6. ",prices.some(price => price > 500))

// 7. Dùng every kiểm tra tất cả giá có lớn hơn 10 không.
console.log("7. ",prices.every(price => price > 10))

// 8. Dùng includes kiểm tra mảng có giá 80 không.
console.log("8. ",prices.includes(80))

// 9. Sắp xếp giá tăng dần bằng sort, nhưng không được làm thay đổi mảng prices gốc.
console.log("9. ",[...prices].sort((a, b) => a - b))
// console.log(prices.toSorted((a, b) => a - b))
// console.log(prices)

// 10. Dùng join nối mảng thành chuỗi, ngăn cách bởi " - ".
const ketQua = prices.join(' - ');
console.log("10. ",JSON.stringify(ketQua));

console.log("------Bài 2: Nối chuỗi phương thức và mảng lồng nhau----------")
//Bài 2: Nối chuỗi phương thức và mảng lồng nhau
// Phần A: Nối chuỗi phương thức (method chaining)
const words = ["javascript", "html", "css", "react", "node", "typescript", "git"];

// Lấy các từ dài hơn 4 ký tự, viết hoa chữ cái đầu, rồi nối thành một chuỗi ngăn cách bởi ", ". Viết trong một câu lệnh (filter → map → join).
const longWordsText = words
    .filter(word => word.length > 4)
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(', ')
console.log("1. ",longWordsText);

// Dùng reduce tính tổng số ký tự của tất cả các từ.
const totalChars = words.reduce((sum, word) => sum + word.length, 0);
console.log("2. ",totalChars);

// Dùng reduce tìm từ dài nhất (nếu có nhiều từ cùng độ dài thì lấy từ xuất hiện trước).
const longestWord = words.reduce((longest, word) => {
    if (word.length > longest.length) {
        return word;
    }
    return longest;
},'');
console.log("3. ",longestWord);

//Phần B: Các phương thức khác
const nested = [1, [2, 3], [4, [5, 6]], 7];
// Dùng flat() làm phẳng 1 cấp.
const flatOneLevel = nested.flat()
console.log("4. ",flatOneLevel);

// Dùng flat() làm phẳng hoàn toàn mọi cấp.
const flatAll = nested.flat(Infinity)
console.log("5. ",flatAll)

// Dùng concat nối ["a", "b"], ["c"] và ["d", "e"] thành một mảng.
const arr1 = ["a", "b"]
const arr2 = ["c"]
const arr3 =  ["d", "e"]
const allLetters = arr1.concat(arr2, arr3);
console.log("6. ",allLetters);

// Dùng Array.from tách chuỗi "hello" thành mảng ký tự.
const greeting = "hello"
console.log("7. ", Array.from(greeting))

// Dùng fill tạo mảng gồm 5 số 0.
const zeros = new Array(5).fill(0);
console.log("8. ",zeros); // [0, 0, 0, 0, 0]

// Dùng at lấy phần tử cuối cùng của mảng words.
console.log("9. ", words.at(-1))

console.log("------Bài 3: Tự viết lại phương thức mảng bằng prototype----------")
//Bài 3: Tự viết lại phương thức mảng bằng prototype
// Thêm các phương thức sau vào Array.prototype để mọi mảng đều gọi được:
// Quy tắc:
//
// Không được dùng phương thức gốc tương ứng bên trong (ví dụ: không dùng map để viết myMap). Chỉ dùng vòng lặp for và this.
//
// callback phải nhận đủ 3 tham số: (element, index, array).
//
// myMap và myFilter phải trả về mảng mới, không làm thay đổi mảng gốc.
//
// myReduce phải xử lý được cả 2 trường hợp: có và không có initialValue.

// // Phương thức tự viết                  // Hoạt động giống
// myForEach(callback)                     // forEach
Array.prototype.myForEach = function (callback) {
    for (let i = 0; i < this.length; i++) {
        callback(this[i], i, this);
    }
};

// myMap(callback)                         // map
Array.prototype.myMap = function (callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        const mappedValue = callback(this[i], i, this);
        result.push(mappedValue);
    }
    return result;
};

// myFilter(callback)                      // filter
Array.prototype.myFilter = function (callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        const keep = callback(this[i], i, this);
        if (keep) {
            result.push(this[i]);
        }
    }
    return result;
};

// myFind(callback)                        // find
Array.prototype.myFind = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            return this[i];
        }
    }
    return undefined;
};
// mySome(callback)                        // some
Array.prototype.mySome = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            return true;
        }
    }
    return false;
};
// myEvery(callback)                       // every
Array.prototype.myEvery = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (!callback(this[i], i, this)) {
            return false;
        }
    }
    return true;
};
// myIncludes(value)                       // includes
Array.prototype.myIncludes = function (value) {
    for (let i = 0; i < this.length; i++) {
        if (this[i] === value || (Number.isNaN(this[i]) && Number.isNaN(value))) {
            return true;
        }
    }
    return false;
};

// myReduce(callback, initialValue)        // reduce
Array.prototype.myReduce = function (callback, initialValue) {
    let acc;
    let start;

    if (arguments.length >= 2) {
        acc = initialValue;
        start = 0;
    } else {
        if (this.length === 0) {
            throw new TypeError('Reduce of empty array with no initial value');
        }
        acc = this[0];
        start = 1;
    }

    for (let i = start; i < this.length; i++) {
        acc = callback(acc, this[i], i, this);
    }

    return acc;
};

const nums = [1, 2, 3, 4, 5];
nums.myForEach((n, i) => console.log(`${i}: ${n}`));
console.log("myMap:", nums.myMap(n => n * 2));
console.log("myFilter:", nums.myFilter(n => n % 2 === 0));
console.log("myFind:", nums.myFind(n => n > 3));
console.log("myFind:", nums.myFind(n => n > 10));
console.log("mySome:", nums.mySome(n => n > 4));
console.log("myEvery:", nums.myEvery(n => n > 0));
console.log("myIncludes:", nums.myIncludes(3));
console.log("myReduce:", nums.myReduce((acc, n) => acc + n, 0));
console.log("myReduce:", nums.myReduce((acc, n) => acc * n));
console.log("nums:", nums);






