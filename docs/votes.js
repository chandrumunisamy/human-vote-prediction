const find = (id) => document.getElementById(id);
const dataset = window.ATLAS_SAMPLES;
const labels = ["Follows", "Cannot tell", "Contradicts"];
let examples = dataset.samples;
let position = Math.max(
  0,
  examples.findIndex((pair) => pair.uid === "55888c"),
);

function render() {
  const pair = examples[position];
  const method = find("method").value;
  find("first").textContent = pair.premise;
  find("second").textContent = pair.hypothesis;
  find("position").textContent = position + 1 + " / " + examples.length;
  const chart = find("chart");
  chart.replaceChildren();
  labels.forEach((label, index) => {
    const predicted = Math.round(pair.pred[method][index] * 1000) / 10;
    addBar(chart, label, pair.votes[index], predicted);
  });
  find("difference").textContent =
    "Divergence for this pair is " +
    pair.jsd[method].toFixed(4) +
    " bits. Lower values mean a closer match.";
}
function step(direction) {
  position = (position + direction + examples.length) % examples.length;
  render();
}
find("filter").onchange = (event) => {
  const choice = event.target.value;
  examples = dataset.samples.filter((pair) => choice === "" || pair.tercile === Number(choice));
  position = 0;
  render();
};
find("previous").onclick = () => step(-1);
find("next").onclick = () => step(1);
find("method").onchange = render;
for (const option of find("method").options) {
  const row = find("scores").insertRow();
  row.insertCell().textContent = option.text;
  row.insertCell().textContent = dataset.summary[option.value].toFixed(4);
}
render();
function addBar(parent, label, count, alternative) {
  const row = document.createElement("div");
  row.className = "of";
  const title = document.createElement("span");
  title.textContent = label;
  const value = document.createElement("strong");
  value.textContent = count + " vs " + alternative;
  row.append(title, value);
  for (const [index, amount] of [count, alternative].entries()) {
    const track = document.createElement("div");
    track.className = index === 0 ? "track" : "track alt";
    const fill = document.createElement("div");
    fill.style.width = amount + "%";
    track.append(fill);
    row.append(track);
  }
  parent.append(row);
}
