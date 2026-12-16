Describe: pigLatin()

Test: "It will add 'way' to the end of words that begin with a vowel."
Code: pigLatin("a");
Expected Output: "away"

Test: "It will add 'way' to the end of words that begin with a vowel no matter the capitalization."
Code: pigLatin("A");
Expected Output: "Away"

Test: "If the word has one or more consonants at the beginning the first consecutive consonants will be move to the end with ay being added as well."
Code: pigLatin("desk");
Expected Output: "eskday"

Test: "If the word begins with qu it will be move."
Code: pigLatin("quick");
Expected Output: "ickquay"

Test: "If the word has qu in it but dosen't start with qu the first letter of the word will be move with ay being added as well."
Code: pigLatin("sequel");
Expected Output: "equelsay"