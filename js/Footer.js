function Footer(parameter) {
	var a_href = parameter[0];
	var img_src = parameter[1];
	var img_alt = parameter[2];
	var aContactUs_innerHTML = parameter[3];

	var indexUrl = "http://liuyifei-tw.blogspot.com/ncr";
	var indexTitle = "劉亦菲 Liu Yifei 仙菲茜影 臺灣後援會";
	var script_type = "text/javascript";

	var div_color = "#FFFFFF";
	var div_fontWeight = "bold";

	var span_display = "inline-block";
	var span_width = "100%";
	var span_backgroundColor = "#404040";
	var span_textAlign = "center";

	var divButtonBar_textAlign = "right";
	var divButtonBar_paddingRight = "1px";
	var divButtonBar_paddingTop = "5px";
	var socialButtonBar_paddingRight = "4px";

	var imgLine_src = "https://storage.live.com/items/41FF206314403908!3515";
	var imgLine_alt = "用Line分享\nShare via Line";

	var h4RelatedLinks_innerHTML = "Related Links 友情連結";

	var a_target = "_blank";
	var a_marginRight = "1px";

	var img_border = "0";

	var divContactUs_paddingBottom = "5px";

	var h4ContactUs_innerHTML = "Contact Us 聯絡我們";

	var aContactUs_href = "mailto:" + aContactUs_innerHTML;
	var aContactUs_textDecoration = "none";

	this.getElement = function () {
		return div;
	};

	this.fit = function () {
		if (scriptFacebook) head.appendChild(scriptFacebook);
		if (scriptTwitter) head.appendChild(scriptTwitter);
		if (scriptGoogle) head.appendChild(scriptGoogle);
	};

	this.documentResized = function () {};

	var head = document.getElementsByTagName('head')[0];
	var scriptFacebook, scriptTwitter, scriptGoogle;

	var div = document.createElement("div");
	div.style.color = div_color;
	div.style.fontWeight = div_fontWeight;

	var span = document.createElement("span");
	div.appendChild(span);
	span.style.display = span_display;
	span.style.width = span_width;
	span.style.backgroundColor = span_backgroundColor;
	span.style.textAlign = span_textAlign;

	var divButtonBar  = document.createElement("div");
	span.appendChild(divButtonBar);
	divButtonBar.style.textAlign = divButtonBar_textAlign;
	divButtonBar.style.paddingRight = divButtonBar_paddingRight;
	divButtonBar.style.paddingTop = divButtonBar_paddingTop;

	var lineButton = document.createElement("a");
	lineButton.href = encodeURI("http://line.me/R/msg/text/?" + indexTitle + "\n" + indexUrl);
	lineButton.target = 'liuyifeitw_line';
	var imgLine = document.createElement("img");
	imgLine.border = img_border;
	imgLine.src = imgLine_src;
	imgLine.alt = imgLine_alt;
	imgLine.title = imgLine_alt;
	imgLine.style.paddingRight = socialButtonBar_paddingRight;
	lineButton.appendChild(imgLine);
	divButtonBar.appendChild(lineButton);

	try {
		var facebookButtonLike = document.createElement("div");
		facebookButtonLike.className = "fb-like";
		facebookButtonLike.setAttribute("data-href", indexUrl);
		facebookButtonLike.setAttribute("data-layout", "button");
		facebookButtonLike.setAttribute("data-action", "like");
		facebookButtonLike.setAttribute("data-show-faces", "false");
		facebookButtonLike.setAttribute("data-share", "false");
		var facebookButtonLikeContainer = document.createElement("span");
		facebookButtonLikeContainer.style.display = span_display;
		facebookButtonLikeContainer.style.verticalAlign = "top";
		facebookButtonLikeContainer.style.paddingRight = socialButtonBar_paddingRight;
		facebookButtonLikeContainer.appendChild(facebookButtonLike);
		divButtonBar.appendChild(facebookButtonLikeContainer);

		var facebookButtonRecommend = document.createElement("div");
		facebookButtonRecommend.className = "fb-like";
		facebookButtonRecommend.setAttribute("data-href", indexUrl);
		facebookButtonRecommend.setAttribute("data-layout", "button");
		facebookButtonRecommend.setAttribute("data-action", "recommend");
		facebookButtonRecommend.setAttribute("data-show-faces", "false");
		facebookButtonRecommend.setAttribute("data-share", "true");
		var facebookButtonRecommendContainer = document.createElement("span");
		facebookButtonRecommendContainer.style.display = span_display;
		facebookButtonRecommendContainer.style.verticalAlign = "top";
		facebookButtonRecommendContainer.style.paddingRight = socialButtonBar_paddingRight;
		facebookButtonRecommendContainer.appendChild(facebookButtonRecommend);
		divButtonBar.appendChild(facebookButtonRecommendContainer);

		scriptFacebook = document.createElement('script');
		scriptFacebook.src = "https://connect.facebook.net/zh_TW/sdk.js#xfbml=1&version=v2.5";
		scriptFacebook.type = script_type;
	} catch(e) {
		scriptFacebook = null;
	}

	try {
		var twitterButton = document.createElement("a");
		twitterButton.href = "https://twitter.com/share";
		twitterButton.className = "twitter-share-button";
		twitterButton.setAttribute("data-url", indexUrl);
		twitterButton.setAttribute("data-text", indexTitle);
		twitterButton.setAttribute("data-hashtags", "劉亦菲,刘亦菲,LiuYifei,CrystalLiu,YifeiLiu");
		var twitterButtonContainer = document.createElement("span");
		twitterButtonContainer.style.display = span_display;
		twitterButtonContainer.style.paddingRight = socialButtonBar_paddingRight;
		twitterButtonContainer.appendChild(twitterButton);
		divButtonBar.appendChild(twitterButtonContainer);

		scriptTwitter = document.createElement('script');
		scriptTwitter.src = "https://platform.twitter.com/widgets.js";
		scriptTwitter.type = script_type;
	} catch(e) {
		scriptTwitter = null;
	}

	try {
		var googleButton = document.createElement("g:plusone");
		googleButton.setAttribute("size", "medium");
		googleButton.setAttribute("href", indexUrl);
		googleButton.setAttribute("annotation", "none");
		googleButton.setAttribute("align", "right");
		var googleButtonContainer = document.createElement("span");
		googleButtonContainer.style.display = span_display;
		googleButtonContainer.style.paddingRight = socialButtonBar_paddingRight;
		googleButtonContainer.appendChild(googleButton);
		divButtonBar.appendChild(googleButtonContainer);

		scriptGoogle = document.createElement('script');
		scriptGoogle.src = "https://apis.google.com/js/platform.js";
		scriptGoogle.type = script_type;
	} catch(e) {
		scriptGoogle = null;
	}

	var divMenuBar = document.createElement("div");
	span.appendChild(divMenuBar);

	var h4RelatedLinks = document.createElement("h4");
	divMenuBar.appendChild(h4RelatedLinks);
	h4RelatedLinks.innerHTML = h4RelatedLinks_innerHTML;

	var a = new Array(a_href.length);
	var img = new Array(a_href.length);
	for (var i = 0; i < a_href.length; i ++) {
		a[i] = document.createElement("a");
		divMenuBar.appendChild(a[i]);
		a[i].href = a_href[i];
		a[i].target = a_target;
		a[i].style.marginRight = a_marginRight;

		img[i] = document.createElement("img");
		a[i].appendChild(img[i]);
		img[i].border = img_border;
		img[i].src = img_src[i];
		img[i].alt = img_alt[i];
		img[i].title = img_alt[i];
	}

	var divContactUs = document.createElement("div");
	span.appendChild(divContactUs);
	divContactUs.style.paddingBottom = divContactUs_paddingBottom;

	var h4ContactUs = document.createElement("h4");
	divContactUs.appendChild(h4ContactUs);
	h4ContactUs.innerHTML = h4ContactUs_innerHTML;

	var aContactUs = document.createElement("a");
	divContactUs.appendChild(aContactUs);
	aContactUs.href = aContactUs_href;
	aContactUs.style.textDecoration = aContactUs_textDecoration;
	aContactUs.style.color = div_color;
	aContactUs.innerHTML = aContactUs_innerHTML;
}