function Header(parameter) {
	var spanName_innerHTML = parameter[0];
	var a_href = parameter[1];
	var a_target = parameter[2];
	var img_src = parameter[3];
	var img_alt = parameter[4];

	var verticalAlign = "top";

	var span_display = "inline-block";
	var span_width = "100%";
	var span_backgroundColor = "#FFF7FF";

	var spanName_cssFloat = "left";
	var spanName_paddingLeftRight = "5px";

	var spanMenuBar_cssFloat = "right";
	var spanMenuBar_paddingLeftRight = "5px";

	var a_marginRight = "1px";

	var img_border = "0";

	var imgHeight = 30;

	this.getElement = function () {
		return div;
	};

	this.fit = function () {
		h3Name.style.whiteSpace = "nowrap";
		var h3Name_marginTopBottom = (imgHeight - h3Name.clientHeight) / 2 + "px";
		h3Name.style.whiteSpace = "";
		h3Name.style.marginTop = h3Name_marginTopBottom;
		h3Name.style.marginBottom = h3Name_marginTopBottom;
	};

	this.documentResized = function () {};

	var div = document.createElement("div");

	var span = document.createElement("span");
	div.appendChild(span);
	span.style.display = span_display;
	span.style.width = span_width;
	span.style.backgroundColor = span_backgroundColor;
	span.style.verticalAlign = verticalAlign;

	var spanName = document.createElement("span");
	span.appendChild(spanName);
	setOnesFloat(spanName, spanName_cssFloat);
	spanName.style.paddingLeft = spanName_paddingLeftRight;
	spanName.style.paddingRight = spanName_paddingLeftRight;

	var h3Name = document.createElement("h3");
	spanName.appendChild(h3Name);
	h3Name.innerHTML = spanName_innerHTML;
	h3Name.style.verticalAlign = verticalAlign;
	if (!isClientSizeWorking()) {
		setOnesFloat(h3Name, "left");
	}

	var spanMenuBar = document.createElement("span");
	span.appendChild(spanMenuBar);
	setOnesFloat(spanMenuBar, spanMenuBar_cssFloat);
	spanMenuBar.style.paddingLeft = spanMenuBar_paddingLeftRight;
	spanMenuBar.style.paddingRight = spanMenuBar_paddingLeftRight;

	var a = new Array(a_href.length);
	var img = new Array(a_href.length);
	for (var i = 0; i < a_href.length; i ++) {
		a[i] = document.createElement("a");
		spanMenuBar.appendChild(a[i]);
		a[i].href = a_href[i];
		a[i].target = a_target[i];
		a[i].style.marginRight = a_marginRight;

		img[i] = document.createElement("img");
		a[i].appendChild(img[i]);
		img[i].border = img_border;
		img[i].src = img_src[i];
		img[i].alt = img_alt[i];
		img[i].title = img_alt[i];
		img[i].style.verticalAlign = verticalAlign;
	}
}