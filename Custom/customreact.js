function customRender(element, variable) {
  // const domElement = document.createElement(element.type);
  // domElement.innerHTML = element.children;
  // domElement.setAttribute("href", element.props.href);
  // domElement.setAttribute("target", element.props.target);
  // variable.appendChild(domElement);  Repetation is there

  const domElement = document.createElement(element.type);
  domElement.innerHTML = element.children;
  for (const prop in element.props) {
    domElement.setAttribute(prop, element.props[prop]);
  }
  variable.appendChild(domElement);
}

const element = {
  type: "a",
  props: {
    href: "www.google.com",
    target: "_blank",
  },
  children: "Click Me",
};
const variable = document.querySelector("#root");

customRender(element, variable);
