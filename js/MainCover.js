function MainCover(parameter) {
	var img_src = 'https://storage.live.com/items/41FF206314403908!3511';

	var div_backgroundColor = 'black';
	var div_backgroundImage = 'url(\'' + img_src + '\')';
	var div_backgroundRepeat = 'no-repeat';
	var div_backgroundPosition_wide = '50% 0%';
	var div_backgroundPosition_narrow = '75% 0%';

	var me = this;
	var unitPixel = 'px';

	this.getElement = function () {
		return div;
	};

	this.fit = function () {
		me.documentResized();
	};

	var imgLoaded = function () {
		removeEventListenerFrom(img, 'load', imgLoaded);
		imgWidth = img.width;
		imgHeightWidthRatio = img.height / imgWidth;
		img_height = img.height + unitPixel;
		div.style.height = img_height;
		me.documentResized();
	};

	var setBackgroundPosition = function () {
		var divWidth = div.clientWidth;
		if (null == imgWidth || 0 == divWidth) {
			return;
		}
		div.style.backgroundPosition = divWidth > imgWidth ? div_backgroundPosition_wide : div_backgroundPosition_narrow;
	};

	var setDivHeight = function () {
		var divWidth = div.clientWidth;
		if (null == imgWidth || 0 == divWidth) {
			return;
		}
		if (divWidth > imgWidth) {
			div.style.backgroundSize = '';
			div.style.height = img_height;
		} else {
			div.style.backgroundSize = divWidth + unitPixel;
			div.style.height = imgHeightWidthRatio * divWidth + unitPixel;
		}
	};

	var div = document.createElement('div');

	var img = document.createElement('img');
	addEventListenerTo(img, 'load', imgLoaded);
	img.src = img_src;
	
	div.style.backgroundColor = div_backgroundColor;
	div.style.backgroundImage = div_backgroundImage;
	div.style.backgroundRepeat = div_backgroundRepeat;

	var imgWidth;
	var imgHeightWidthRatio;
	var img_height;

	if (null == div.style.backgroundSize) {
		this.documentResized = setBackgroundPosition;
	} else {
		div.style.backgroundPosition = div_backgroundPosition_wide;
		this.documentResized = setDivHeight;
	}
}