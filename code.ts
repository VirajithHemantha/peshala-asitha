function doPost(e: any) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet();

  try {
    let data;
    if (e.parameter && e.parameter.payload) {
      data = JSON.parse(e.parameter.payload);
    } else {
      data = JSON.parse(e.postData.contents);
    }

    const type = data.type || 'rsvp'; // default to rsvp if not provided

    if (type === 'rsvp') {
      const sheetName = 'RSVP';
      let rsvpSheet = sheet.getSheetByName(sheetName);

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

      const guestNames = guests.map((g: any) => g.name).join(', ');
      const meals = guests.map((g: any) => g.meal).join(', ');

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
  } catch (error: any) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// Add CORS headers for OPTIONS request (preflight) if making direct JSON fetch calls
function doOptions(e: any) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  };

  return ContentService.createTextOutput('')
    .setMimeType(ContentService.MimeType.JSON);
}
