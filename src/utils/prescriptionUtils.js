
/**
 * Extracts potential dates from text using regex.
 * Supports formats: DD/MM/YYYY, DD-MM-YYYY, DD.MM.YYYY, YYYY-MM-DD
 * Also attempts to handle month names like "22 Jan 2024".
 */
export const extractDate = (text) => {
    // Regex for DD/MM/YYYY or similar
    // Matches 01-31, 01-12, 1900-2099
    const dateRegexInfo = /\b(?:0?[1-9]|[12][0-9]|3[01])[-/.](?:0?[1-9]|1[012])[-/.](?:19|20)\d\d\b/g;

    // Regex for YYYY-MM-DD
    const dateRegexIso = /\b(?:19|20)\d\d[-/.](?:0?[1-9]|1[012])[-/.](?:0?[1-9]|[12][0-9]|3[01])\b/g;

    // Regex for DD Month YYYY (e.g., 12 Jan 2024, 12 January 2024)
    const dateRegexText = /\b(?:0?[1-9]|[12][0-9]|3[01])\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(?:19|20)\d\d\b/gi;

    const matchesInfo = text.match(dateRegexInfo) || [];
    const matchesIso = text.match(dateRegexIso) || [];
    const matchesText = text.match(dateRegexText) || [];

    const allMatches = [...matchesInfo, ...matchesIso, ...matchesText];

    // Return unique found dates
    return [...new Set(allMatches)];
};

/**
 * Verifies if a date string is within the valid range (last 2 months).
 * @param {string} dateString - The date string found in the text.
 * @returns {object} { isValid: boolean, daysOld: number, date: Date }
 */
export const verifyPrescriptionDate = (dateString) => {
    const today = new Date();
    // Normalize date string for parsing if needed, but Date.parse handles many
    let date = new Date(dateString);

    // If "DD/MM/YYYY", JS Date might parse as MM/DD/YYYY depending on locale or fail.
    // Let's manually parse normalized DD/MM/YYYY to avoid ambiguity.
    if (/\d{1,2}[-./]\d{1,2}[-./]\d{4}/.test(dateString)) {
        const parts = dateString.split(/[-./]/);
        // Assuming DD/MM/YYYY
        date = new Date(parts[2], parts[1] - 1, parts[0]);
    }

    if (isNaN(date.getTime())) {
        return { isValid: false, reason: "Invalid Date Format", date: null };
    }

    // Check if future date
    if (date > today) {
        return { isValid: false, reason: "Date is in the future", date };
    }

    const twoMonthsAgo = new Date();
    twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 2);

    if (date < twoMonthsAgo) {
        return {
            isValid: false,
            reason: "Prescription is older than 2 months",
            date
        };
    }

    return { isValid: true, reason: "Valid", date };
};

/**
 * Main verification orchestration.
 * In a real app, this might just coordinate the results.
 */
export const checkPrescriptionValidity = (extractedText) => {
    const dates = extractDate(extractedText);

    if (dates.length === 0) {
        return { status: 'Invalid', reason: 'No clear date found on prescription.', date: null };
    }

    // Check all found dates, if ANY is valid, we might consider it valid, 
    // OR we pick the most recent one. Usually, we want the "prescription date".
    // Let's pick the most recent valid date found.

    let bestResult = null;

    for (const dStr of dates) {
        const result = verifyPrescriptionDate(dStr);
        if (result.isValid) {
            // If we find a valid date, we can stop and accept it (optimistic)
            // or we can look for others. Let's take the first valid one for now.
            return { status: 'Valid', reason: 'Valid date found.', date: dStr };
        }
        // Keep track of the "best" failure (e.g. expired is better than invalid format)
        if (!bestResult || (result.date && !bestResult.date)) {
            bestResult = result;
        }
    }

    // If we are here, no valid date was found.
    return {
        status: 'Invalid',
        reason: bestResult ? bestResult.reason : 'Date is too old or invalid.',
        date: bestResult ? dates[0] : null
    };
};
