document.addEventListener('DOMContentLoaded', () => {
    const plainTextInput = document.getElementById('plainTextInput');
    const shiftRange = document.getElementById('shiftRange');
    const shiftValueSpan = document.getElementById('shiftValue');
    const encodeButton = document.getElementById('encodeButton');
    const encodedOutput = document.getElementById('encodedOutput');

    const encodeText = (text, shift) => {
        return text.split('').map(char => {
            const charCode = char.charCodeAt(0);
            if (charCode >= 65 && charCode <= 90) { // Uppercase letters
                return String.fromCharCode(((charCode - 65 + shift) % 26) + 65);
            } else if (charCode >= 97 && charCode <= 122) { // Lowercase letters
                return String.fromCharCode(((charCode - 97 + shift) % 26) + 97);
            }
            return char; // Non-alphabetic characters remain unchanged
        }).join('');
    };

    const updateEncodedOutput = () => {
        const text = plainTextInput.value;
        const shift = parseInt(shiftRange.value);
        shiftValueSpan.textContent = shift;
        encodedOutput.value = encodeText(text, shift);
    };

    plainTextInput.addEventListener('input', updateEncodedOutput);
    shiftRange.addEventListener('input', updateEncodedOutput);
    encodeButton.addEventListener('click', updateEncodedOutput);

    // Initial update
    updateEncodedOutput();
});
