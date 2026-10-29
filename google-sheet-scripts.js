// ===== GOOGLE SHEET IDs =====
var SHEET_A = "1KHXqh8eXYKF4dWPY51Z7p7N1X60MaHkTNHKmT2TIgRo"; // Sheet: "All_Information"

// ===== TAB NAMES =====
var SHEET_A_TAB_A = "LiveBooking_IMPORT";             // Sheet: "All_Information" >> Tab: "LiveBooking_IMPORT"
var SHEET_A_TAB_B = "LiveBooking_Import_MIRROR";     // Sheet: "All_Information" >> Tab: "LiveBooking_Import_MIRROR"
var SHEET_A_TAB_C = "LiveOccupancy_IMPORT";         // Sheet: "All_Information" >> Tab: "LiveOccupancy_IMPORT"
var SHEET_A_TAB_D = "LiveOccupancy_Import_MIRROR"; // Sheet: "All_Information" >> Tab: "LiveOccupancy_Import_MIRROR"

// ===== FUNCTIONS =====
function MIRROR() {
  var ss = SpreadsheetApp.openById(SHEET_A);

  mirrorColumns(ss, SHEET_A_TAB_A, SHEET_A_TAB_B, 7);
  mirrorColumns(ss, SHEET_A_TAB_C, SHEET_A_TAB_D, 16);
}

function mirrorColumns(ss, sourceTabName, destinationTabName, numCols) {
  var source = ss.getSheetByName(sourceTabName);
  var destination = ss.getSheetByName(destinationTabName);
  var numRows = source.getLastRow();

  if (numRows === 0) return;

  var data = source.getRange(1, 1, numRows, numCols).getValues();
  destination.getRange(1, 1, numRows, numCols).clearContent();
  destination.getRange(1, 1, numRows, numCols).setValues(data);
}