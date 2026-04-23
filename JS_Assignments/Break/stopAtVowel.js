function stopAtVowel(str) {
    let vowels = "aeiouAEIOU";
    let consonantCount = 0;
    let foundVowel = false;

    for (let i = 0; i < str.length; i++) {
        console.log(str[i]);

        if (vowels.includes(str[i])) {
            console.log("Stopped at vowel: '" + str[i] + "'");
            console.log("Consonants before vowel: " + consonantCount);
            foundVowel = true;
            break;
        } else {
            consonantCount++;          // count consonants before vowel
        }
    }

    if (!foundVowel) {
        console.log("No vowel found!");
        console.log("Total consonants: " + consonantCount);
    }
}

stopAtVowel("strength");