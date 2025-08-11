document.addEventListener('DOMContentLoaded', init, false);

function init() {
  update_language();
  document.getElementById('page_icon_home').addEventListener('click', function() { select_page('home'); });
  document.getElementById('page_icon_setup').addEventListener('click', function() { select_page('setup'); });

  document.getElementById('number_D1').addEventListener('change', function() { modbus_set_D(1,parseInt(this.value, 10)); });
  document.getElementById('button_R0').addEventListener('click', function() { modbus_set_R(0, 1); });

  select_page('home');
}

function update_values(res) {
  var tablink;
  if (res < 0) {
    document.getElementById('value_D0').textContent = "-";
  }
  else {
    document.getElementById('value_D0').textContent = tablink[modbus_get_D(0)].textContent;
  }
}
