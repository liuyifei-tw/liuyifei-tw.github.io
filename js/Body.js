function Body(parameter) {
	var HeightRecord = function () {
		this.height = -1;
		this.time = new Date().getTime();
		this.isShaking = false;
		this.divergentTimes = 0;
	}

	var iframe_name = parameter[0];
	var iframe_src = parameter[1];

	var divBorderWidth = 2;
	var div_border = divBorderWidth + "px solid";
	var div_borderColorRightBottom = "#808080";
	var div_overflow = "hidden";

	var iframe_borderWidth = '0px';
	var iframe_width = "100%";

	this.getElement = function () {
		return div;
	};

	this.fit = function () {
		frameWindow = iframe.contentWindow;
		setInterval(trySetFrameHieght, setFrameHeightPeriod);
	};

	this.documentResized = function () {};

	var setHeightRecords = function (isShaking, isDiverging, currentTime) {
		tempHeightRecord = heightRecordLast;
		heightRecordLast = heightRecordCurrent;
		heightRecordCurrent = tempHeightRecord;
		heightRecordCurrent.height = iframeHeight;
		heightRecordCurrent.time = currentTime;
		heightRecordCurrent.isShaking = isShaking;
		if (isDiverging) {
			heightRecordCurrent.divergentTimes = heightRecordLast.divergentTimes + 1;
		} else {
			heightRecordCurrent.divergentTimes = 0;
		}
	}

	var setFrameHieght = function (currentTime) {
		frameCrossDomain = frameWindow.frames;
		for (indexFrameCrossDomain = 0; indexFrameCrossDomain < frameCrossDomain.length; indexFrameCrossDomain ++) {
			try {
				iframeHeight = (isIE8 ? frameCrossDomain[indexFrameCrossDomain].document.documentElement.scrollHeight : frameCrossDomain[indexFrameCrossDomain].document.documentElement.clientHeight);
				if (iframeHeight == heightRecordCurrent.height || iframeHeight < minimumIframeHeight) {
					return false;
				}
				if (currentTime - heightRecordLast.time > heightRecordCriticalInterval || (iframeHeight != heightRecordLast.height && iframeHeight - heightRecordCurrent.height != heightRecordCurrent.height - heightRecordLast.height)) {
					iframeHeightCorrected = iframeHeight + iframeHeightCorrection;
					iframe.style.height = iframeHeightCorrected + heightTolerance + iframeHeightUnit;
					div.style.height = iframeHeightCorrected + iframeHeightUnit;
					setHeightRecords(false, false, currentTime);
					return false;
				}
				if (iframeHeight == heightRecordLast.height) {
					if (!heightRecordLast.isShaking) {
						iframeHeightCorrected = iframeHeight + iframeHeightCorrection;
						iframe.style.height = iframeHeightCorrected + heightTolerance + iframeHeightUnit;
						div.style.height = iframeHeightCorrected + iframeHeightUnit;
						setHeightRecords(true, false, currentTime);
						return false;
					}
					if (heightRecordCurrent.height > heightRecordLast.height) {
						heightRecordCurrent.height = heightRecordLast.height;
					} else {
						iframeHeightCorrected = heightRecordLast.height + iframeHeightCorrection;
						iframe.style.height = iframeHeightCorrected + heightTolerance + iframeHeightUnit;
						div.style.height = iframeHeightCorrected + iframeHeightUnit;
					}
					return false;
				}
				if (3 != heightRecordCurrent.divergentTimes) {
					iframeHeightCorrected = iframeHeight + iframeHeightCorrection;
					iframe.style.height = iframeHeightCorrected + heightTolerance + iframeHeightUnit;
					div.style.height = iframeHeightCorrected + iframeHeightUnit;
					setHeightRecords(false, true, currentTime);
					return false;
				}
				var difference = iframeHeight - heightRecordCurrent.height;
				heightRecordCurrent.height = iframeHeight - 4 * difference;
				iframeHeightCorrected = heightRecordCurrent.height - difference + iframeHeightCorrection;
				iframe.style.height = iframeHeightCorrected + heightTolerance + iframeHeightUnit;
				div.style.height = iframeHeightCorrected + iframeHeightUnit;
				return false;
			} catch(e) {}
		}
		if (html.clientHeight == iframeHeightCorrected) {
			return true;
		}
		iframeHeightCorrected = html.clientHeight;
		iframeHeight = iframeHeightCorrected - iframeHeightCorrection;
		iframe.style.height = iframeHeightCorrected + heightTolerance + iframeHeightUnit;
		div.style.height = iframeHeightCorrected + iframeHeightUnit;
		setHeightRecords(false, false, currentTime);
		return true;
	}

	var trySetFrameHieght = function () {
		var currentTime = new Date().getTime();
		if (threadNone != threadFlag) {
			return;
		}
		threadFlag = currentTime;
		if (currentTime != threadFlag) {
			return;
		}

		isIframeHeightDefault = setFrameHieght(currentTime);
		if (doScrollIntoView) {
			if (isIframeHeightDefault) {
				if (notYetScrollIntoView) {
					notYetScrollIntoView = false;
					div.scrollIntoView();
				}
			} else if (!notYetScrollIntoView) {
				notYetScrollIntoView = true;
			}
		} else if (!isIframeHeightDefault) {
			doScrollIntoView = true;
		}

		threadFlag = threadNone;
	}

	var me = this;
	var frameWindow;
	var setFrameHeightPeriod = 20;
	var threadNone = -1;
	var threadFlag = threadNone;
	var tempHeightRecord;
	var frameCrossDomain;
	var indexFrameCrossDomain;
	var iframeHeight;
	var isIE8 = null != navigator.userAgent.match(/MSIE 8\./);
	var heightRecordCurrent = new HeightRecord();
	var heightRecordLast = new HeightRecord();
	var heightRecordCriticalInterval = 2000;
	var iframeHeightCorrected;
	var minimumIframeHeight = 2;
	var iframeHeightCorrection = 41;
	var iframeHeightUnit = "px";
	var heightTolerance = 10;
	var isIframeHeightDefault;
	var doScrollIntoView = false;
	var notYetScrollIntoView = true;
	var html = document.documentElement;

	var div = document.createElement("div");
	div.style.border = div_border;
	div.style.borderRightColor = div_borderColorRightBottom;
	div.style.borderBottomColor = div_borderColorRightBottom;
	if (!/Firefox\/\d+\.\d+/.test(navigator.userAgent)) {
		div.style.overflow = div_overflow;
	}

	var iframe = document.createElement("iframe");
	div.appendChild(iframe);
	iframe.name = iframe_name;
	iframe.style.borderWidth = iframe_borderWidth;
	iframe.style.width = iframe_width;
	iframe.src = iframe_src;
}