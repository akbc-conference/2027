(function () {
  'use strict';
  if (!['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) ||
      !new URLSearchParams(location.search).has('adjust-banner')) return;
  var banner = document.getElementById('masthead');
  if (!banner) return;
  var defaults = { position: 43, zoom: 100, height: 518 };
  var values = Object.assign({}, defaults);
  var key = 'akbc-2027-banner-preview';
  try {
    var saved = JSON.parse(localStorage.getItem(key));
    if (saved) Object.keys(defaults).forEach(function (key) {
      if (Number.isFinite(saved[key])) values[key] = saved[key];
    });
  } catch (_) {}
  var panel = document.createElement('section');
  panel.setAttribute('aria-label', 'Banner adjustment controls');
  panel.style.cssText = 'max-width:970px;margin:18px auto;padding:18px 22px;background:#f3f6fa;border:1px solid #c8d4e0;border-radius:8px;color:#172d43;font:16px/1.5 Arial,sans-serif;';
  panel.innerHTML = '<strong style="font-size:20px">Adjust the banner</strong>' +
    '<p style="margin:6px 0 14px">Changes appear immediately and are remembered in this browser. Move the photo slider right to show more temple. These controls only appear in the local adjustment preview.</p>';
  var controls = [
    ['position', 'Photo position: more sky / more temple', 0, 100, '%'],
    ['zoom', 'Photo zoom', 100, 160, '%'],
    ['height', 'Banner height', 300, 650, 'px']
  ];
  var inputs = {}, outputs = {};
  controls.forEach(function (spec) {
    var name = spec[0];
    values[name] = Math.min(spec[3], Math.max(spec[2], values[name]));
    var label = document.createElement('label');
    label.style.cssText = 'display:block;margin:12px 0;color:#172d43;font-size:16px';
    label.textContent = spec[1] + ' ';
    var output = document.createElement('output');
    outputs[name] = output;
    label.appendChild(output);
    var input = document.createElement('input');
    input.type = 'range'; input.min = spec[2]; input.max = spec[3]; input.step = 1;
    input.value = values[name];
    input.style.cssText = 'display:block;width:100%;margin:8px 0;accent-color:#1e548c';
    input.addEventListener('input', function () { values[name] = Number(input.value); apply(); });
    inputs[name] = input;
    label.appendChild(input); panel.appendChild(label);
  });
  var reset = document.createElement('button');
  reset.type = 'button'; reset.textContent = 'Reset';
  reset.style.cssText = 'margin:8px 0;padding:9px 18px;font-size:16px;background:#1e548c;color:white;border:0;border-radius:4px;cursor:pointer';
  reset.addEventListener('click', function () {
    values = Object.assign({}, defaults);
    Object.keys(inputs).forEach(function (key) { inputs[key].value = values[key]; });
    apply();
  });
  panel.appendChild(reset);
  var summary = document.createElement('input');
  summary.type = 'text'; summary.readOnly = true;
  summary.setAttribute('aria-label', 'Your selected banner settings');
  summary.style.cssText = 'width:100%;font-size:16px;margin:8px 0;padding:10px;background:white;color:#172d43';
  summary.addEventListener('click', function () { summary.select(); });
  panel.appendChild(summary);
  var help = document.createElement('p');
  help.textContent = 'When it looks right, send me the settings above and I’ll apply them to the site.';
  help.style.margin = '6px 0 0'; panel.appendChild(help);
  banner.insertAdjacentElement('afterend', panel);
  var photo = new Image();
  photo.onload = apply;
  photo.src = banner.style.backgroundImage.slice(5, -2);
  function apply() {
    banner.style.setProperty('height', values.height + 'px', 'important');
    banner.style.backgroundPosition = 'center ' + values.position + '%';
    if (photo.naturalWidth) {
      var scale = Math.max(banner.clientWidth / photo.naturalWidth, values.height / photo.naturalHeight) * values.zoom / 100;
      banner.style.backgroundSize = (photo.naturalWidth * scale) + 'px ' + (photo.naturalHeight * scale) + 'px';
    }
    controls.forEach(function (spec) { outputs[spec[0]].textContent = values[spec[0]] + spec[4]; });
    summary.value = 'Position: ' + values.position + '%; zoom: ' + values.zoom + '%; height: ' + values.height + 'px';
    try { localStorage.setItem(key, JSON.stringify(values)); } catch (_) {}
  }
  window.addEventListener('resize', apply);
  apply();
}());
