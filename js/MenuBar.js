function MenuBar(parameter) {
	var BUTTON_URL = parameter[0];
	var BUTTON_TARGET = parameter[1];
	var BUTTON_IMAGE = parameter[2];
	var BUTTON_IMAGE_HOVER = parameter[3];
	var BUTTON_TITLE = parameter[4];
	var MENU_LENGTH = BUTTON_URL.length;
	var BUTTON_LENGTH = [];
	var i, j, LENGTH;
	for (i = 0; i < MENU_LENGTH; i ++) {
		BUTTON_LENGTH.push(BUTTON_URL[i].length);
	}
	var IMAGE_WIDTH;
	var IMAGE_HEIGHT;
	var MARGIN_CENTER = '0 auto';
	var SPAN_DISPLAY = 'inline-block';
	var SPAN_VERTICAL_ALIGN = 'top';
	var IMG_VERTICAL_ALIGN = 'top';
	var NO_DISPLAY = 'none';
	var MAX_IMAGE_RATIO = 1;
	var imgButtonFirstLoaded;

	var me = this;

	var BACKGROUND_COLOR = '#8F4FCF';

	var SPAN_MENU_WIDTH = 100 / MENU_LENGTH + '%';

	var IMG_BUTTON_BORDER = '0';
	var IMG_BUTTON_MAX_WIDTH = '100%';

	var DIV_DROPDOWN_POSITION = 'relative';

	this.getElement = function() {
		return div;
	};

	this.fit = function() {
		if (null == imgButtonFirstLoaded || '' == divMenuBar.style.maxWidth || 0 == imgButtonFirstLoaded.clientHeight) {
			setTimeout(me.fit, 40);
			return;
		}
		me.documentResized();
	};

	this.documentResized = function() {
		var buttonHeight;
		if (null == imgButtonFirstLoaded || '' == divMenuBar.style.maxWidth || 0 == (buttonHeight = imgButtonFirstLoaded.clientHeight)) return;
		divMenuBar.style.maxHeight = buttonHeight + 'px';
	};

	var onImgHoverLoaded = function(e) {
		var img = e.target || e.srcElement;
		if (null == IMAGE_WIDTH) {
			IMAGE_WIDTH = img.width;
			IMAGE_HEIGHT = img.height;
			divMenuBar.style.maxWidth = MAX_IMAGE_RATIO * MENU_LENGTH * IMAGE_WIDTH + 'px';
		}
		img.style.display = NO_DISPLAY;
		div.appendChild(img);
		removeEventListenerFrom(img, 'load', onImgHoverLoaded);
	};

	var onImgButtonLoaded = function(e) {
		if (null == imgButtonFirstLoaded) imgButtonFirstLoaded = e.target || e.srcElement;
		removeEventListenerFrom(e.target || e.srcElement, 'load', onImgButtonLoaded);
	};

	var onMenuEntered = function(e) {
		var target = e.target || e.srcElement;
		var dropDown;
		while (null == (dropDown = target.dropDown)) target = target.parentNode;
		dropDown.style.display = '';
	};

	var onMenuExited = function(e) {
		var target = e.target || e.srcElement;
		while (null == (dropDown = target.dropDown)) target = target.parentNode;
		dropDown.style.display = NO_DISPLAY;
	};

	var onButtonEntered = function(e) {
		var target = e.target || e.srcElement;
		target.src = target.imgHover;
	};

	var onButtonExited = function(e) {
		var target = e.target || e.srcElement;
		target.src = target.img;
	};

	var getAButton = function(parentNode, menuIndex, buttonIndex) {
		var aButtonNew = document.createElement('a');
		parentNode.appendChild(aButtonNew);
		aButtonNew.href = BUTTON_URL[menuIndex][buttonIndex];
		aButtonNew.target = BUTTON_TARGET[menuIndex][buttonIndex];
		return aButtonNew;
	};

	var getImgButton = function(parentNode, menuIndex, buttonIndex) {
		var imgButtonNew = document.createElement('img');
		parentNode.appendChild(imgButtonNew);
		imgButtonNew.img = BUTTON_IMAGE[menuIndex][buttonIndex];
		imgButtonNew.imgHover = BUTTON_IMAGE_HOVER[menuIndex][buttonIndex];
		if (0 == buttonIndex) addEventListenerTo(imgButtonNew, 'load', onImgButtonLoaded);
		imgButtonNew.src = imgButtonNew.img;
		imgButtonNew.alt = BUTTON_TITLE[menuIndex][buttonIndex];
		imgButtonNew.title = imgButtonNew.alt;
		imgButtonNew.style.border = IMG_BUTTON_BORDER;
		imgButtonNew.style.verticalAlign = IMG_VERTICAL_ALIGN;
		imgButtonNew.style.maxWidth = IMG_BUTTON_MAX_WIDTH;
		try {
			addEventListenerTo(imgButtonNew, 'mouseover', onButtonEntered);
			addEventListenerTo(imgButtonNew, 'mouseout', onButtonExited);
			addEventListenerTo(imgButtonNew, 'focus', onButtonEntered);
			addEventListenerTo(imgButtonNew, 'blur', onButtonExited);
		} catch(e) {}
		try {
			addEventListenerTo(imgButtonNew, 'touchstart', onButtonEntered);
			addEventListenerTo(imgButtonNew, 'touchend', onButtonExited);
			addEventListenerTo(imgButtonNew, 'touchcancel', onButtonExited);
		} catch(e) {}
		return imgButtonNew;
	};

	var div = document.createElement('div');
	div.style.background = BACKGROUND_COLOR;

	var divMenuBar = document.createElement('div');
	div.appendChild(divMenuBar);
	divMenuBar.style.margin = MARGIN_CENTER;

	var imgHover = [], imgHoverNew;
	for (i = 0; i < MENU_LENGTH; i ++) {
		LENGTH = BUTTON_LENGTH[i];
		for (j = 0; j < LENGTH; j ++) {
			imgHoverNew = document.createElement('img');
			addEventListenerTo(imgHoverNew, 'load', onImgHoverLoaded);
			imgHoverNew.src = BUTTON_IMAGE_HOVER[i][j];
			imgHover.push(imgHoverNew);
		}
	}

	var spanMenu = [], spanMenuNew, aButton = [], aButtonNew, aButtonList, divDropDown = [], divDropDownNew, imgButton = [], imgButtonNew, imgButtonList;
	for (i = 0; i < MENU_LENGTH; i ++) {
		spanMenuNew = document.createElement('span');
		divMenuBar.appendChild(spanMenuNew);
		spanMenuNew.style.display = SPAN_DISPLAY;
		spanMenuNew.style.verticalAlign = SPAN_VERTICAL_ALIGN;
		spanMenuNew.style.width = SPAN_MENU_WIDTH;
		try {
			addEventListenerTo(spanMenuNew, 'mouseover', onMenuEntered);
			addEventListenerTo(spanMenuNew, 'mouseout', onMenuExited);
			addEventListenerTo(spanMenuNew, 'focus', onMenuEntered);
			addEventListenerTo(spanMenuNew, 'blur', onMenuExited);
		} catch(e) {}
		try {
			addEventListenerTo(spanMenuNew, 'touchstart', onMenuEntered);
			addEventListenerTo(spanMenuNew, 'touchend', onMenuExited);
			addEventListenerTo(spanMenuNew, 'touchcancel', onMenuExited);
		} catch(e) {}
		spanMenu.push(spanMenuNew);

		aButtonNew = getAButton(spanMenuNew, i, 0);
		aButtonList = [aButtonNew];
		aButton.push(aButtonList);

		imgButtonNew = getImgButton(aButtonNew, i, 0);
		addEventListenerTo(imgButtonNew, 'click', cancelEvent);
		imgButtonList = [imgButtonNew];
		imgButton.push(imgButtonList);

		divDropDownNew = document.createElement('div');
		spanMenuNew.appendChild(divDropDownNew);
		spanMenuNew.dropDown = divDropDownNew;
		divDropDownNew.style.position = DIV_DROPDOWN_POSITION;
		divDropDownNew.style.display = NO_DISPLAY;
		divDropDown.push(divDropDownNew);

		LENGTH = BUTTON_LENGTH[i];
		for (j = 1; j < LENGTH; j ++) {
			aButtonNew = getAButton(divDropDownNew, i, j);
			aButtonList.push(aButtonNew);

			imgButtonNew = getImgButton(aButtonNew, i, j);
			imgButtonList.push(imgButtonNew);
		}
	}
}