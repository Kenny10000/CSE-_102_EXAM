function palindrome(word) {
    let reversedWord = word.split('').reverse().join('');
    if (word === reversedWord) {
        return 'it is a palindrome';
    } else {
        return 'it is not a palindrome';
    }
}

console.log(palindrome('racecar')); 