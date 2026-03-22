function Weibo(parameter) {
	var iframeHidden_src = "http://baike.baidu.com/subview/3064/13233367.htm?noadapt=1";
	var iframeHidden_display = "none";

	var iframe_src_first = "https://m.weibo.cn/u/3261134763";
	// var iframe_src_first = "http://v.t.sina.com.cn/widget/widget_blog.php?uid=3261134763&height=500&showpic=1";
	var iframe_src = "http://widget.weibo.com/weiboshow/index.php?language=&width=270&height=500&fansRow=2&followbtn=1&ptype=1&speed=0&skin=5&isTitle=1&noborder=1&isWeibo=1&isFans=0&uid=3261134763&colors=fcfcfc,fcfcfc,666666,136ec2,ffffff&ch=spr_qdhz_bd_baidubaike_weibo_cj01&dpc=1";
	var iframe_height = "500px";
	var iframe_width = "100%";
	var iframe_borderWidth = "0px";

	this.getElement = function () {
		return div;
	};

	var iframeHiddenLoaded = function () {
		removeEventListenerFrom(iframeHidden, "load", iframeHiddenLoaded);
		addEventListenerTo(iframe, "load", iframeSecondLoaded);
		iframe.src = iframe_src;
	};

	var iframeFirstLoaded = function () {
		removeEventListenerFrom(iframe, "load", iframeFirstLoaded);
		div.appendChild(iframeHidden);
		addEventListenerTo(iframeHidden, "load", iframeHiddenLoaded);
		iframeHidden.src = iframeHidden_src;
	};

	var iframeSecondLoaded = function () {
		removeEventListenerFrom(iframe, "load", iframeSecondLoaded);
		div.removeChild(iframeHidden);
	};

	var div = document.createElement("div");

	var iframe = document.createElement("iframe");
	div.appendChild(iframe);
	iframe.style.height = iframe_height;
	iframe.style.width = iframe_width;
	iframe.style.borderWidth = iframe_borderWidth;
	// addEventListenerTo(iframe, "load", iframeFirstLoaded);
	iframe.src = iframe_src_first;

	var iframeHidden;
	iframeHidden = document.createElement("iframe");
	iframeHidden.style.display = iframeHidden_display;
}