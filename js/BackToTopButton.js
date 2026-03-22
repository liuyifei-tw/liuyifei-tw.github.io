function BackToTopButton(parameter) {
	var anchorTop_href = '#';
	var spanTop_position = 'fixed';
	var spanTop_display = 'inline-block';
	var spanTop_textAlign = 'center';
	var spanTop_right = '5px';
	var spanTop_bottom = '50px';
	var spanTopSize = 30;
	var spanTop_size = spanTopSize + 'px';
	var spanTop_fontSize = '12px';
	var spanTop_backgroundColor = 'white';
	var spanTop_opacity = '0.5';
	var spanTop_text = 'Top';

	this.getElement = function () {
		return anchorTop;
	};

	this.fit = function () {
		var spanTopPaddingTopBottom = (spanTopSize - spanTop.clientHeight) / 2;
		if (0 >= spanTopPaddingTopBottom) {
			return;
		}
		var spanTop_paddingTopBottom = spanTopPaddingTopBottom + 'px';
		spanTop.style.paddingTop = spanTop_paddingTopBottom;
		spanTop.style.paddingBottom = spanTop_paddingTopBottom;
	};

	this.documentResized = function () {};

	var enterButton = function(e) {
		var target = e.target || e.srcElement;
		target.style.opacity = '';
	};

	var exitButton = function(e) {
		var target = e.target || e.srcElement;
		target.style.opacity = spanTop_opacity;
	};

	var anchorTop = document.createElement('a');
	anchorTop.href = anchorTop_href;
	var spanTop = document.createElement('span');
	spanTop.style.position = spanTop_position;
	spanTop.style.display = spanTop_display;
	spanTop.style.textAlign = spanTop_textAlign;
	spanTop.style.right = spanTop_right;
	spanTop.style.bottom = spanTop_bottom;
	spanTop.style.width = spanTop_size;
	spanTop.style.fontSize = spanTop_fontSize;
	spanTop.style.backgroundColor = spanTop_backgroundColor;
	spanTop.style.opacity = spanTop_opacity;
	try {
		addEventListenerTo(spanTop, 'mouseover', enterButton);
		addEventListenerTo(spanTop, 'mouseout', exitButton);
		addEventListenerTo(spanTop, 'focus', enterButton);
		addEventListenerTo(spanTop, 'blur', exitButton);
	} catch(e) {}
	try {
		addEventListenerTo(spanTop, 'touchstart', enterButton);
		addEventListenerTo(spanTop, 'touchend', exitButton);
		addEventListenerTo(spanTop, 'touchcancel', exitButton);
	} catch(e) {}
	spanTop.appendChild(document.createTextNode(spanTop_text));
	anchorTop.appendChild(spanTop);
}