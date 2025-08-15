document.addEventListener('DOMContentLoaded', () => {
    const cipherTextInput = document.getElementById('cipherTextInput');
    const decodeButton = document.getElementById('decodeButton');
    const decryptionsOutput = document.getElementById('decryptionsOutput');
    const frequencyChart = document.getElementById('frequencyChart');

    // English letter frequencies (approximate)
    const ENGLISH_FREQUENCIES = {
        'A': 0.08167, 'B': 0.01492, 'C': 0.02782, 'D': 0.04253, 'E': 0.12702,
        'F': 0.02228, 'G': 0.02015, 'H': 0.06094, 'I': 0.06966, 'J': 0.00153,
        'K': 0.00772, 'L': 0.04025, 'M': 0.02406, 'N': 0.06749, 'O': 0.07507,
        'P': 0.01929, 'Q': 0.00095, 'R': 0.05987, 'S': 0.06327, 'T': 0.09056,
        'U': 0.02758, 'V': 0.00978, 'W': 0.02360, 'X': 0.00150, 'Y': 0.01974,
        'Z': 0.00074
    };

    decodeButton.addEventListener('click', decodeCipher);

    function decodeCipher() {
        const ciphertext = cipherTextInput.value.toUpperCase();
        decryptionsOutput.innerHTML = ''; // Clear previous results
        frequencyChart.innerHTML = ''; // Clear previous chart

        if (!ciphertext.trim()) {
            decryptionsOutput.innerHTML = '<p>Please enter some text to decode.</p>';
            return;
        }

        const possibleDecryptions = [];

        for (let shift = 0; shift < 26; shift++) {
            let decryptedText = '';
            const currentFrequencies = {};
            let totalLetters = 0;

            for (let i = 0; i < ciphertext.length; i++) {
                const char = ciphertext[i];
                if (char >= 'A' && char <= 'Z') {
                    const charCode = char.charCodeAt(0);
                    const decryptedCharCode = ((charCode - 65 - shift + 26) % 26) + 65;
                    const decryptedChar = String.fromCharCode(decryptedCharCode);
                    decryptedText += decryptedChar;

                    currentFrequencies[decryptedChar] = (currentFrequencies[decryptedChar] || 0) + 1;
                    totalLetters++;
                } else {
                    decryptedText += char;
                }
            }

            const calculatedFrequencies = {};
            for (const char in currentFrequencies) {
                calculatedFrequencies[char] = currentFrequencies[char] / totalLetters;
            }

            const score = calculateChiSquared(calculatedFrequencies);
            possibleDecryptions.push({
                shift: shift,
                text: decryptedText,
                score: score,
                frequencies: calculatedFrequencies
            });
        }

        // Sort by score (lower score is better)
        possibleDecryptions.sort((a, b) => a.score - b.score);

        displayDecryptions(possibleDecryptions);
        visualizeFrequency(possibleDecryptions[0].frequencies); // Visualize the best guess
    }

    function calculateChiSquared(calculatedFrequencies) {
        let chiSquared = 0;
        for (const char in ENGLISH_FREQUENCIES) {
            const observed = calculatedFrequencies[char] || 0;
            const expected = ENGLISH_FREQUENCIES[char];
            chiSquared += Math.pow(observed - expected, 2) / expected;
        }
        return chiSquared;
    }

    function displayDecryptions(decryptions) {
        decryptions.forEach((option, index) => {
            const div = document.createElement('div');
            div.classList.add('decryption-option');
            div.style.animationDelay = `${index * 0.05}s`; // Stagger animation

            const shiftInfo = document.createElement('h3');
            shiftInfo.textContent = `Shift: ${option.shift} (Score: ${option.score.toFixed(4)})`;
            div.appendChild(shiftInfo);

            const p = document.createElement('p');
            p.textContent = option.text;
            div.appendChild(p);

            decryptionsOutput.appendChild(div);
        });
    }

    function visualizeFrequency(frequencies) {
        const sortedLetters = Object.keys(ENGLISH_FREQUENCIES).sort();
        const maxFrequency = Math.max(...Object.values(frequencies));

        sortedLetters.forEach(char => {
            const freq = frequencies[char] || 0;
            const barHeight = (freq / maxFrequency) * 100; // Scale to 100% of chart height

            const barContainer = document.createElement('div');
            barContainer.classList.add('bar-container');

            const bar = document.createElement('div');
            bar.classList.add('bar');
            bar.style.height = `${barHeight}%`;

            const barValue = document.createElement('span');
            barValue.classList.add('bar-value');
            barValue.textContent = `${(freq * 100).toFixed(2)}%`;
            bar.appendChild(barValue);

            const barLabel = document.createElement('span');
            barLabel.classList.add('bar-label');
            barLabel.textContent = char;

            barContainer.appendChild(bar);
            barContainer.appendChild(barLabel);
            frequencyChart.appendChild(barContainer);
        });
    }
});
