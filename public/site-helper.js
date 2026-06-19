// public/site-helper.js
(function() {
  "use strict";

  // 配置对象：包含提示卡片、关键词徽章和访问说明的静态数据
  var config = {
    siteUrl: "https://zhcn-portal-okooo.com",
    keywords: ["okooo", "门户", "指南", "帮助"],
    tipCards: [
      { title: "快速开始", content: "访问上方链接即可进入门户主页，无需注册。" },
      { title: "导航提示", content: "使用顶部菜单浏览各个功能板块。" },
      { title: "关键词搜索", content: "在页面内可搜索相关关键词，例如 okooo。" }
    ],
    accessNotes: [
      "本站为公开门户，所有用户均可自由访问。",
      "建议使用最新版浏览器获得最佳体验。",
      "如遇问题，请刷新页面或稍后重试。"
    ]
  };

  // 辅助函数：创建带类名的 DOM 元素
  function createElement(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  // 构建提示卡片区域
  function buildTipCards(container) {
    var wrapper = createElement("div", "tip-cards-wrapper");
    var heading = createElement("h3", "tip-cards-heading", "💡 页面提示卡片");
    wrapper.appendChild(heading);

    config.tipCards.forEach(function(card) {
      var cardEl = createElement("div", "tip-card");
      var titleEl = createElement("div", "tip-card-title", card.title);
      var contentEl = createElement("div", "tip-card-content", card.content);
      cardEl.appendChild(titleEl);
      cardEl.appendChild(contentEl);
      wrapper.appendChild(cardEl);
    });

    container.appendChild(wrapper);
  }

  // 构建关键词徽章区域
  function buildKeywordBadges(container) {
    var wrapper = createElement("div", "keyword-badges-wrapper");
    var heading = createElement("h3", "badges-heading", "🏷️ 关键词徽章");
    wrapper.appendChild(heading);

    var badgeContainer = createElement("div", "badge-container");
    config.keywords.forEach(function(keyword) {
      var badge = createElement("span", "keyword-badge", keyword);
      badge.title = "关键词: " + keyword;
      badgeContainer.appendChild(badge);
    });
    wrapper.appendChild(badgeContainer);

    container.appendChild(wrapper);
  }

  // 构建访问说明区域
  function buildAccessNotes(container) {
    var wrapper = createElement("div", "access-notes-wrapper");
    var heading = createElement("h3", "notes-heading", "📋 访问说明");
    wrapper.appendChild(heading);

    var list = createElement("ul", "access-notes-list");
    config.accessNotes.forEach(function(note) {
      var item = createElement("li", "access-note-item", note);
      list.appendChild(item);
    });
    wrapper.appendChild(list);

    container.appendChild(wrapper);
  }

  // 添加基础样式（内联）
  function injectStyles() {
    var style = document.createElement("style");
    style.textContent = [
      ".site-helper-container { font-family: Arial, sans-serif; max-width: 600px; margin: 20px auto; padding: 15px; border: 1px solid #ddd; border-radius: 8px; background: #f9f9f9; }",
      ".tip-cards-wrapper, .keyword-badges-wrapper, .access-notes-wrapper { margin-bottom: 20px; }",
      ".tip-cards-heading, .badges-heading, .notes-heading { font-size: 1.2em; margin: 0 0 10px; color: #333; }",
      ".tip-card { background: #fff; border-left: 4px solid #4a90d9; padding: 8px 12px; margin-bottom: 8px; border-radius: 4px; }",
      ".tip-card-title { font-weight: bold; color: #4a90d9; margin-bottom: 4px; }",
      ".tip-card-content { color: #555; }",
      ".badge-container { display: flex; flex-wrap: wrap; gap: 8px; }",
      ".keyword-badge { display: inline-block; background: #e0f0ff; color: #2c5f8a; padding: 4px 10px; border-radius: 12px; font-size: 0.9em; border: 1px solid #b8d4f0; }",
      ".keyword-badge:hover { background: #cce4ff; }",
      ".access-notes-list { list-style: disc; padding-left: 20px; color: #444; }",
      ".access-note-item { margin-bottom: 4px; }",
      ".site-helper-footer { text-align: center; font-size: 0.85em; color: #999; margin-top: 10px; }",
      ".site-helper-footer a { color: #4a90d9; text-decoration: none; }"
    ].join("");
    document.head.appendChild(style);
  }

  // 主初始化函数
  function init() {
    injectStyles();

    var container = createElement("div", "site-helper-container");
    container.id = "site-helper";

    buildTipCards(container);
    buildKeywordBadges(container);
    buildAccessNotes(container);

    // 添加页脚：显示关联 URL
    var footer = createElement("div", "site-helper-footer");
    var link = createElement("a", null, config.siteUrl);
    link.href = config.siteUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    footer.appendChild(document.createTextNode("关联站点: "));
    footer.appendChild(link);
    container.appendChild(footer);

    // 将整个组件插入到页面 body 末尾或指定占位
    var target = document.getElementById("site-helper-placeholder") || document.body;
    target.appendChild(container);
  }

  // 在 DOM 加载完成后执行
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();