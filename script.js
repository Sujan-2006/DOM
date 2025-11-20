// jQuery DOM Manipulation
$(document).ready(function () {
  // 1. Change the text color of all list items to blue
  $('#fruitList li').css('color', '#1d4ed8'); // Tailwind blue-700

  // 2. Add a new list item "Mango" at the end of the list
  $('#fruitList').append('<li>Mango</li>');

  // 3. Highlight the first and last list items using different background colors
  $('#fruitList li:first')
    .addClass('first-item');  // green background via CSS class

  $('#fruitList li:last')
    .addClass('last-item');   // red background via CSS class

  // 4. Display the total number of list items below the list
  const total = $('#fruitList li').length;
  $('#totalItems').text('Total items: ' + total);
});
