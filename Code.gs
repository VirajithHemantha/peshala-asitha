function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet();

  try {
    let data;
    // Handle both modern JSON payloads and legacy FormData (no-cors)
    if (e.parameter && e.parameter.payload) {
      data = JSON.parse(e.parameter.payload);
    } else {
      data = JSON.parse(e.postData.contents);
    }

    const type = data.type || 'rsvp'; // Default to rsvp if missing

    if (type === 'rsvp') {
      const sheetName = 'RSVP';
      let rsvpSheet = sheet.getSheetByName(sheetName);

      // Auto-generate sheet and headers if it doesn't exist
      if (!rsvpSheet) {
        rsvpSheet = sheet.insertSheet(sheetName);
        rsvpSheet.appendRow([
          'Submitted At',
          'Attendance',
          'Party Type',
          'Guest Count',
          'Guest Names',
          'Meals',
        ]);
        rsvpSheet.getRange(1, 1, 1, 6).setFontWeight('bold');
        rsvpSheet.setFrozenRows(1);
      }

      const attendance = data.attendance || '';
      const partyType = data.partyType || '';
      const guestCount = data.guestCount || 0;
      const guests = data.guests || [];
      const submittedAt = data.submittedAt || new Date().toISOString();

      const guestNames = guests.map(function(g) { return g.name; }).join(', ');
      const meals = guests.map(function(g) { return g.meal; }).join(', ');

      rsvpSheet.appendRow([
        submittedAt,
        attendance,
        partyType,
        guestCount,
        guestNames,
        meals,
      ]);

      return ContentService.createTextOutput(
        JSON.stringify({ status: 'success', type: 'rsvp' })
      ).setMimeType(ContentService.MimeType.JSON);

    } else if (type === 'wishes') {
      const sheetName = 'Wishes';
      let wishesSheet = sheet.getSheetByName(sheetName);

      // Auto-generate sheet and headers if it doesn't exist
      if (!wishesSheet) {
        wishesSheet = sheet.insertSheet(sheetName);
        wishesSheet.appendRow(['Submitted At', 'Name', 'Message']);
        wishesSheet.getRange(1, 1, 1, 3).setFontWeight('bold');
        wishesSheet.setFrozenRows(1);
      }

      const name = data.name || '';
      const message = data.message || '';
      const submittedAt = data.submittedAt || new Date().toISOString();

      wishesSheet.appendRow([submittedAt, name, message]);

      return ContentService.createTextOutput(
        JSON.stringify({ status: 'success', type: 'wishes' })
      ).setMimeType(ContentService.MimeType.JSON);

    } else {
      return ContentService.createTextOutput(
        JSON.stringify({ status: 'error', message: 'Unknown type' })
      ).setMimeType(ContentService.MimeType.JSON);
    }
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// Add CORS headers for OPTIONS request (preflight) if making direct JSON fetch calls
function doOptions(e) {
  return ContentService.createTextOutput('')
    .setMimeType(ContentService.MimeType.JSON);
}
