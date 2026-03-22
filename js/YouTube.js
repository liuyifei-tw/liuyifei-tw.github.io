function YouTube(parameter) {
	var div_height = '100%';

	var iframe_width = '100%';
	var iframe_height = '100%';
	var iframe_borderWidth = '0px';
	var iframe_src = 'https://www.youtube.com/embed/dmprerCQx_8';
	var heightWidthRatio = 0.75;

	this.getElement = function() {
		return div;
	};

	this.getHeightWidthRatio = function() {
		return heightWidthRatio;
	};

	var div = document.createElement('div');
	div.style.height = div_height;

	var iframe = document.createElement('iframe');
	div.appendChild(iframe);
	iframe.style.width = iframe_width;
	iframe.style.height = iframe_height;
	iframe.style.borderWidth = iframe_borderWidth;
	iframe.setAttribute('allowfullscreen', '');
	iframe.src = iframe_src;
}