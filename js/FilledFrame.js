function FilledFrame(parameter) {
	var iframe_src = parameter;

	var div_height = "100%";
	var div_boxSizing = "border-box";
	var div_border_RightBottom = "1px inset #BFBFBF";
	
	var iframe_height = "100%";
	var iframe_width = "100%";
	var iframe_borderWidth = "0px";

	this.getElement = function () {
		return div;
	};

	this.getWindow = function () {
		return iframe.contentWindow;
	}

	var div = document.createElement("div");
	div.style.height = div_height;
	div.style.boxSizing = div_boxSizing;
	div.style.borderRight = div_border_RightBottom;
	div.style.borderBottom = div_border_RightBottom;

	var iframe = document.createElement("iframe");
	div.appendChild(iframe);
	iframe.style.height = iframe_height;
	iframe.style.width = iframe_width;
	iframe.style.borderWidth = iframe_borderWidth;
	iframe.src = iframe_src;
}