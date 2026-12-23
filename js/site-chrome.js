/* Shiori Teaching Site - 统一页尾与右下角浮动按钮 */
(function () {
	'use strict';

	var STANDARD_FOOTER = "<footer class=\"site-footer\">\n\t\t<div class=\"footer-col\">\n\t\t\t<h4>开源项目</h4>\n\t\t\t<p><a href=\"https://github.com/1145141919810TONNY/webgalgameengine\" target=\"_blank\">引擎本体与启动器</a> · <a href=\"@P@license_engine.html\" target=\"_blank\">使用协议</a> · <a href=\"https://github.com/1145141919810TONNY/webgalgameengine/blob/main/license.txt\" target=\"_blank\">GitHub</a></p>\n\t\t\t<p><a href=\"https://github.com/1145141919810TONNY/Shiori-editor\" target=\"_blank\">可视化编辑器</a> · <a href=\"@P@license_editor.html\" target=\"_blank\">使用协议</a> · <a href=\"https://github.com/1145141919810TONNY/Shiori-editor/blob/main/license.txt\" target=\"_blank\">GitHub</a></p>\n\t\t\t<p><a href=\"https://github.com/1145141919810TONNY/ShioriPlugin\" target=\"_blank\">引擎插件专属仓库</a></p>\n\t\t</div>\n\t\t<div class=\"footer-col\">\n\t\t\t<h4>闭源项目</h4>\n\t\t\t<p><a href=\"https://github.com/1145141919810TONNY/Shiori-manager\" target=\"_blank\">管理器与签发器</a></p>\n\t\t\t<p><a href=\"@P@license_manager.html\" target=\"_blank\">管理器使用协议</a> · <a href=\"https://github.com/1145141919810TONNY/Shiori-manager/blob/main/license.txt\" target=\"_blank\">GitHub</a></p>\n                <p><a href=\"@P@license_signer.html\" target=\"_blank\">签发器使用协议</a> · <a href=\"https://github.com/1145141919810TONNY/Shiori-manager/blob/main/licensesigner.txt\" target=\"_blank\">GitHub</a></p>\n\t\t</div>\n\t\t<div class=\"footer-col\">\n\t\t\t<h4>第三方开源协议</h4>\n\t\t\t<p><a href=\"@P@opensource_engine.html\" target=\"_blank\">启动器</a> · <a href=\"https://github.com/1145141919810TONNY/webgalgameengine/blob/main/OPEN_SOURCE_LICENSES.txt\" target=\"_blank\">GitHub</a> | <a href=\"@P@opensource_manager.html\" target=\"_blank\">管理器</a> · <a href=\"https://github.com/1145141919810TONNY/Shiori-manager/blob/main/OPEN_SOURCE_LICENSES_SIGNER.txt\" target=\"_blank\">GitHub</a> <br/>\n\t\t\t\t<a href=\"@P@opensource_signer.html\" target=\"_blank\">签发器</a> · <a href=\"https://github.com/1145141919810TONNY/Shiori-manager/blob/main/OPEN_SOURCE_LICENSES.txt\" target=\"_blank\">GitHub</a> | <a href=\"@P@opensource_editor.html\" target=\"_blank\">编辑器</a> · <a href=\"https://github.com/1145141919810TONNY/Shiori-editor/blob/main/OPEN_SOURCE_LICENSES.txt\" target=\"_blank\">GitHub</a></p>\n\t\t\t\n\t\t</div>\n\t\t<p class=\"footer-copyright\" style=\"text-align:center\"><a href=\"@P@MIT_LICENSE.html\" target=\"_blank\">本网页采用 MIT License 协议</a> · <a href=\"https://github.com/1145141919810TONNY/Shioriteaching/blob/main/LICENSE\" target=\"_blank\">GitHub</a>，与 Shiori 其他项目协议不同，详情请参照各自的协议文件<br>\n\t\t\t<a href=\"https://1145141919810tonny.github.io/Shioriteaching/\" target=\"_blank\">GitHub Pages 在线服务</a> · <a href=\"https://wakudemo.cn/games/100266\" target=\"_blank\">WakuDemo 应用商店</a>\n\t\t\t\t&nbsp;&nbsp;&nbsp;&nbsp;联系方式：<a href=\"mailto:3099637681@qq.com\">QQ</a> · <a href=\"https://space.bilibili.com/87412647\" target=\"_blank\">bilibili</a><br>\n\t\t\tCopyright &copy; <span class=\"footer-year\"></span> bilibili 月が綺麗ですね_ All Rights Reserved.</p>\n\t</footer>";
	var COLLAB_FOOTER = "<footer class=\"site-footer\">\n\t\t<div class=\"wrap\">\n\t\t\t<div>\n\t\t\t\t<h4>开源项目</h4>\n\t\t\t\t<p><a href=\"https://github.com/1145141919810TONNY/webgalgameengine\" target=\"_blank\">引擎本体与启动器</a> · <a href=\"@P@license_engine.html\" target=\"_blank\">使用协议</a></p>\n\t\t\t\t<p><a href=\"https://github.com/1145141919810TONNY/Shiori-editor\" target=\"_blank\">可视化编辑器</a></p>\n\t\t\t\t<p><a href=\"https://github.com/1145141919810TONNY/ShioriPlugin\" target=\"_blank\">引擎插件专属仓库</a></p>\n\t\t\t</div>\n\t\t\t<div>\n\t\t\t\t<h4>联动相关</h4>\n\t\t\t\t<p><a href=\"@P@icon.html\">品牌图标与 Logo</a> · <a href=\"@P@charsnew.html\">高级立绘系统</a></p>\n\t\t\t\t<p><a href=\"@P@assets.html\">资源管理与配置</a> · <a href=\"@P@license_engine.html\">引擎模板使用协议</a></p>\n\t\t\t\t<p><a href=\"https://mp.weixin.qq.com/s/mJ-XWknh3kCtv0sfvaCBFA\" target=\"_blank\">公众号联动文章</a></p>\n\t\t\t</div>\n\t\t\t<div>\n\t\t\t\t<h4>联系方式</h4>\n\t\t\t\t<p><a href=\"mailto:3099637681@qq.com\">QQ</a> · <a href=\"https://space.bilibili.com/87412647\" target=\"_blank\">bilibili</a></p>\n\t\t\t\t<p><a href=\"https://1145141919810tonny.github.io/Shioriteaching/\" target=\"_blank\">GitHub Pages 在线服务</a></p>\n\t\t\t</div>\n\t\t\t<p class=\"footer-copyright\">\n\t\t\t\tShiori Engine Copyright &copy; <span class=\"footer-year\"></span> bilibili 月が綺麗ですね_ All Rights Reserved. | 十二生肖斗兽棋 Copyright &copy; 2013 - <span class=\"footer-year\"></span> bilibili 月が綺麗ですね_ All Rights Reserved.\n\t\t\t</p>\n\t\t</div>\n\t</footer>";

	function getInfo() {
		var cfg = document.querySelector('script[data-site-chrome]');
		var rootUrl;
		if (cfg && cfg.getAttribute('src')) {
			// 脚本固定位于站点根目录下的 js/，由脚本地址反推站点根，不依赖页面层级
			rootUrl = new URL('..', new URL('./', new URL(cfg.getAttribute('src'), location.href)));
		} else {
			rootUrl = new URL('./', location.href);
		}
		var linkPrefix = new URL('html/', rootUrl).href;
		return {
			linkPrefix: linkPrefix,
			footerHtml: (cfg && cfg.hasAttribute('data-footer-collab') ? COLLAB_FOOTER : STANDARD_FOOTER).replace(/@P@/g, linkPrefix),
			floatBtn: !!(cfg && cfg.hasAttribute('data-float-btn')),
			scrollBottom: !!(cfg && cfg.hasAttribute('data-scroll-bottom'))
		};
	}

	function makeBtn(id, text, floatBtn) {
		var btn = document.createElement('button');
		btn.id = id;
		btn.type = 'button';
		if (floatBtn) btn.className = 'float-btn';
		btn.textContent = text;
		btn.style.display = 'none';
		return btn;
	}

	function inject() {
		var info = getInfo();
		var footer = document.querySelector('footer.site-footer');
		if (!footer) {
			var box = document.createElement('div');
			box.innerHTML = info.footerHtml.trim();
			footer = box.firstElementChild || box.firstChild;
			if (footer) document.body.appendChild(footer);
		}

		var anchor = footer && footer.parentNode ? footer : document.body;
		var downBtn = null;
		if (info.scrollBottom && !document.getElementById('scrollToBottomBtn')) {
			downBtn = makeBtn('scrollToBottomBtn', '滚到底部', info.floatBtn);
			anchor.parentNode.insertBefore(downBtn, anchor);
		}
		var upBtn = document.getElementById('backToTopBtn');
		if (!upBtn) {
			upBtn = makeBtn('backToTopBtn', '回到顶部', info.floatBtn);
			anchor.parentNode.insertBefore(upBtn, anchor);
		}

		function fillYear() {
			var year = String(new Date().getFullYear());
			var nodes = document.querySelectorAll('.footer-year, #current-year');
			for (var i = 0; i < nodes.length; i++) nodes[i].textContent = year;
		}
		fillYear();

		function updateButtons() {
			var scrollY = window.scrollY || window.pageYOffset || 0;
			var docHeight = document.documentElement.scrollHeight;
			var winHeight = window.innerHeight;
			upBtn.style.display = scrollY > 300 ? 'block' : 'none';
			if (downBtn) {
				var atBottom = (scrollY + winHeight) >= docHeight - 50;
				downBtn.style.display = (docHeight > winHeight + 10 && !atBottom) ? 'block' : 'none';
			}
		}
		window.addEventListener('scroll', updateButtons, { passive: true });
		updateButtons();

		upBtn.addEventListener('click', function () {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		});
		if (downBtn) {
			downBtn.addEventListener('click', function () {
				window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
			});
		}
	}

	inject();
})();
