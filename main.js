var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/i18n.js
var require_i18n = __commonJS({
  "src/i18n.js"(exports2, module2) {
    var messages = {
      "\u670B\u53CB": "friend",
      "\u628A\u559C\u6B22\u7684\u753B\u9762\uFF0C\u7559\u5728\u6BCF\u5929\u5F00\u59CB\u7684\u5730\u65B9\u3002": "Start each day with a view you love.",
      "\u77E5\u8BC6\u6982\u89C8": "Vault overview",
      "\u5F53\u4E0B": "Today",
      "\u6587\u5B57\u70ED\u529B\u56FE": "Writing activity",
      "\u4EBA\u751F\u8FDB\u5EA6": "Life timeline",
      "\u4EBA": "Me",
      "\u591C\u6DF1\u4E86": "Still up",
      "\u65E9\u4E0A\u597D": "Good morning",
      "\u4E2D\u5348\u597D": "Hello",
      "\u4E0B\u5348\u597D": "Good afternoon",
      "\u665A\u4E0A\u597D": "Good evening",
      "\u6B63\u5728\u6574\u7406\u4ECA\u5929\u7684\u684C\u9762\u2026": "Getting your desk ready\u2026",
      "\u684C\u9762\u6682\u65F6\u6CA1\u6709\u51C6\u5907\u597D": "Your desk could not be loaded",
      "\u518D\u8BD5\u4E00\u6B21": "Try again",
      "\u6240\u6709\u5185\u5BB9\u5747\u4FDD\u5B58\u5728\u672C\u5730": "Everything stays in your vault",
      "{0} \u7BC7\u7B14\u8BB0": "{0} notes",
      "{0} \u7684\u5934\u50CF": "Avatar for {0}",
      "\u9605\u8BFB\u6696\u7EB8": "Warm paper",
      "\u9ED1\u767D\u6781\u7B80": "Monochrome",
      "\u67D4\u548C\u7C89\u7EA2": "Soft pink",
      "\u9759\u8C27\u6D77\u84DD": "Quiet ocean",
      "\u5F53\u524D\u4E3B\u9898\uFF1A{0}\uFF0C\u70B9\u51FB\u5207\u6362": "Theme: {0}. Click to switch",
      "\u5207\u6362\u5230\u767D\u5929\u6A21\u5F0F": "Switch to light mode",
      "\u5207\u6362\u5230\u9ED1\u591C\u6A21\u5F0F": "Switch to dark mode",
      "\u6253\u5F00\u56FE\u7247\u6240\u5728\u7B14\u8BB0\uFF1A{0}": "Open image source note: {0}",
      "\u4E0A\u4E0B\u62D6\u52A8\u53D6\u666F": "Drag up or down to frame",
      "\u4ED3\u5E93\u4E2D\u6682\u672A\u627E\u5230\u5F15\u7528\u8FD9\u5F20\u56FE\u7247\u7684\u7B14\u8BB0\u3002": "No note referencing this image was found in your vault.",
      "\u4E0A\u4E00\u5F20\u5C01\u9762": "Previous cover",
      "\u7B2C {0} \u5F20\u5C01\u9762": "Cover {0}",
      "\u4E0B\u4E00\u5F20\u5C01\u9762": "Next cover",
      "{0} \u9879": "{0} items",
      "\u8FD9\u4E2A\u8303\u56F4\u5185\u8FD8\u6CA1\u6709\u53EF\u663E\u793A\u7684\u7B14\u8BB0\u3002": "No notes to show in this range yet.",
      "\u4ECA\u65E5 {0} \u5B57": "Today \xB7 {0} chars",
      "\u4ECA\u65E5\u5B57\u6570": "Characters written today",
      "\u4ECA\u5929\u8FD8\u662F\u4E00\u5F20\u767D\u7EB8": "A fresh page awaits",
      "\u5199\u4E0B\u7B2C\u4E00\u53E5\u8BDD\uFF0C\u5C31\u5DF2\u7ECF\u662F\u4E00\u6B21\u5F00\u59CB\u3002": "Your first sentence is already a beginning.",
      "\u4ECA\u65E5\u5173\u8054": "Related today",
      "\u5DF2\u7ECF\u8D70\u8FC7": "Lived",
      "\u8BB0\u5F55\u8DE8\u5EA6": "Journal span",
      "\u5929": "days",
      "\u65E5\u671F": "Date",
      "\u67E5\u770B\u5E76\u8DF3\u8F6C\u65E5\u671F": "Browse and jump to a date",
      "\u4F7F\u7528\u6EDA\u8F6E\u6216\u62D6\u52A8\u56DE\u770B\u8FC7\u53BB\u65E5\u671F": "Scroll or drag to revisit past dates",
      "\u4ECA\u5929": "Today",
      "\u6253\u5F00\u65E5\u671F\u5B9A\u4F4D": "Open date picker",
      "\u9009\u62E9\u4EBA\u751F\u8FDB\u5EA6\u65E5\u671F": "Choose a timeline date",
      "\u56DE\u5230\u4ECA\u5929": "Return to today",
      "\uFF0C\u6709\u65E5\u8BB0": ", journal available",
      "\u4E0A\u4E00\u6708": "Previous month",
      "\u4E0B\u4E00\u6708": "Next month",
      "\u5E74\u4EFD": "Year",
      "\u6708\u4EFD": "Month",
      "\u8FD1 {0} \u5929": "Last {0} days",
      "\u8FD1{0}\u5468\u65E5\u8BB0\u5B57\u6570": "Journal chars \xB7 {0} weeks",
      "\u8FD1{0}\u5468\u5199\u4F5C\u65E5": "Writing days \xB7 {0} weeks",
      "\u6D3B\u8DC3\u65E5\u5747\u5B57\u6570": "Chars per active day",
      "{0}\uFF0C{1} \u5B57": "{0}, {1} characters",
      "\u5C11": "Less",
      "\u591A": "More",
      "\u5355\u65E5\u65E5\u8BB0\u6700\u9AD8 {0} \u5B57": "Best day \xB7 {0} chars",
      "\u6253\u5F00 {0}": "Open {0}",
      "\u5F85\u529E\u62FE\u53D6": "Task pickup",
      "\u6563\u843D\u5728 {0} \u7BC7\u7B14\u8BB0\u4E2D": "Across {0} notes",
      "\u6E05\u5355\u8FD8\u662F\u7A7A\u7684": "A clear space to begin",
      "\u4ECA\u5929\u7684\u6E05\u5355\uFF0C\u6F02\u4EAE\u6536\u5C3E": "All done. Beautifully finished!",
      "\u53EA\u5DEE\u4E00\u70B9\uFF0C\u7A33\u7A33\u6536\u5C3E": "Almost there. Keep it steady",
      "\u5DF2\u7ECF\u8D70\u8FC7\u4E00\u534A": "Already halfway there",
      "\u8282\u594F\u6B63\u5728\u5F62\u6210": "Finding your rhythm",
      "\u5DF2\u7ECF\u5F00\u59CB\uFF0C\u5F88\u597D": "A good start",
      "\u5148\u5B8C\u6210\u6700\u5C0F\u7684\u4E00\u4EF6": "Start with one small task",
      "\u6F02\u4EAE\u6536\u5C3E": "A beautiful finish",
      "\u5F85\u5B8C\u6210 {0}": "To do {0}",
      "\u6700\u8FD1\u5B8C\u6210 {0}": "Recent {0}",
      "\u6062\u590D\u5F85\u529E\uFF1A{0}": "Mark incomplete: {0}",
      "\u5B8C\u6210\u5F85\u529E\uFF1A{0}": "Complete task: {0}",
      "\u5F85\u529E\u72B6\u6001\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u6253\u5F00\u539F\u7B14\u8BB0\u68C0\u67E5\u3002": "Could not update the task. Please check the source note.",
      "\u5F53\u524D\u6CA1\u6709\u6563\u843D\u7684\u672A\u5B8C\u6210\u4E8B\u9879": "No unfinished tasks in this scope",
      "\u8FD8\u6CA1\u6709\u6700\u8FD1\u5B8C\u6210\u7684\u4E8B\u9879": "No recently completed tasks yet",
      "\u4ECA\u5929\u5DF2\u7ECF\u7559\u4E0B\u4E86\u4E00\u4E9B\u6587\u5B57\u3002": "You have already written something today.",
      "\u4E3B\u9875\u53EA\u4FDD\u7559\u9700\u8981\u88AB\u770B\u89C1\u7684\u4FE1\u606F\u3002\u5168\u90E8\u6570\u636E\u5747\u4ECE\u672C\u5730\u4ED3\u5E93\u8BFB\u53D6\u3002": "A home for what matters. All data is read from your local vault.",
      "\u4E2A\u4EBA\u8D44\u6599": "Profile",
      "\u5C01\u9762\u4E0E\u5916\u89C2": "Cover and appearance",
      "\u4E3B\u9875\u4E0E\u7EDF\u8BA1": "Home and statistics",
      "\u70ED\u529B\u56FE\u4E0E\u58F0\u97F3": "Heatmap and sound",
      "\u7B14\u8BB0\u4E0E\u5F85\u529E": "Notes and tasks",
      "\u901A\u7528\u8BBE\u7F6E": "General",
      "\u754C\u9762\u8BED\u8A00": "Interface language",
      "\u81EA\u52A8\u8DDF\u968F Obsidian \u7684\u8BED\u8A00\u8BBE\u7F6E\uFF0C\u91CD\u542F\u540E\u751F\u6548\u3002\u5F53\u524D\u652F\u6301\u7B80\u4F53\u4E2D\u6587\u548C\u82F1\u6587\uFF0C\u5176\u4ED6\u8BED\u8A00\u663E\u793A\u82F1\u6587\u3002": "Follows Obsidian's language after restart. Simplified Chinese and English are supported; other languages use English.",
      "\u7559\u7A7A\u4F7F\u7528\u968F\u8BED\u8A00\u5207\u6362\u7684\u9ED8\u8BA4\u6587\u6848\uFF1B\u81EA\u5B9A\u4E49\u6587\u5B57\u4FDD\u6301\u539F\u6837\u3002": "Leave blank for a language-aware default. Custom text is kept exactly as entered.",
      "\u79F0\u547C": "Display name",
      "\u663E\u793A\u5728\u4E3B\u9875\u95EE\u5019\u4E2D\u3002": "Shown in your home greeting.",
      "\u5934\u50CF": "Avatar",
      "\u5C1A\u672A\u9009\u62E9\u5934\u50CF\uFF1B\u7559\u7A7A\u65F6\u663E\u793A\u540D\u5B57\u9996\u5B57\u3002": "No avatar selected. Your initial is shown when empty.",
      "\u9009\u62E9\u56FE\u7247": "Choose image",
      "\u9009\u62E9\u5C01\u9762\u56FE\u7247": "Choose cover images",
      "\u9009\u62E9\u5934\u50CF": "Choose avatar",
      "\u56FE\u7247\u6587\u4EF6\u5939": "Image folder",
      "\u5168\u90E8\u56FE\u7247": "All images",
      "\u641C\u7D22\u56FE\u7247\u540D\u6216\u8DEF\u5F84": "Search by name or path",
      "\u53D6\u6D88": "Cancel",
      "\u786E\u5B9A": "Apply",
      "\u79FB\u9664 {0}": "Remove {0}",
      "\u786E\u5B9A\uFF08{0}\uFF09": "Apply ({0})",
      "\u6CA1\u6709\u627E\u5230\u56FE\u7247\uFF0C\u8BF7\u5207\u6362\u6587\u4EF6\u5939\u6216\u66F4\u6539\u641C\u7D22\u8BCD\u3002": "No images found. Try a different folder or search.",
      "\u663E\u793A\u66F4\u591A\u56FE\u7247": "Show more images",
      "\u56FE\u7247\u8BBE\u7F6E\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": "Could not save image settings. Try again.",
      "\u5DF2\u9009 {0} \u5F20\uFF0C\u6309\u9009\u62E9\u987A\u5E8F\u8F6E\u64AD\u3002": "Selected: {0}. Covers play in selection order.",
      "\u53EF\u4ECE\u4ED3\u5E93\u4E2D\u9009\u62E9\u591A\u5F20\u56FE\u7247\u3002": "Choose one or more images from your vault.",
      "\u5C01\u9762\u6587\u6848": "Cover caption",
      "\u663E\u793A\u5728\u6A2A\u5E45\u5E95\u90E8\u3002": "Shown at the bottom of the banner.",
      "\u5C01\u9762\u56FE\u7247": "Cover images",
      "\u81EA\u52A8\u8F6E\u64AD": "Auto-rotate covers",
      "\u8F6E\u64AD\u95F4\u9694": "Rotation interval",
      "3\u201330 \u79D2\u3002": "3\u201330 seconds.",
      "\u5C01\u9762\u81EA\u7136\u6E38\u79FB": "Gentle cover movement",
      "\u56FE\u7247\u4EC5\u505A\u7F13\u6162\u7684\u4E0A\u4E0B\u53D6\u666F\uFF0C\u4E0D\u518D\u81EA\u52A8\u653E\u5927\u7F29\u5C0F\u3002\u624B\u52A8\u62D6\u52A8\u540E\u4F1A\u8BB0\u4F4F\u8BE5\u56FE\u7247\u7684\u4F4D\u7F6E\u3002": "Gently shifts the framing vertically without zooming. A manual drag saves the position for that image.",
      "\u91CD\u7F6E\u5C01\u9762\u53D6\u666F": "Reset cover framing",
      "\u6E05\u9664\u6240\u6709\u56FE\u7247\u7684\u624B\u52A8\u4E0A\u4E0B\u4F4D\u7F6E\uFF0C\u6062\u590D\u81EA\u7136\u6E38\u79FB\u3002": "Clear saved vertical positions and restore gentle movement.",
      "\u6062\u590D\u9ED8\u8BA4": "Reset",
      "\u5C01\u9762\u53D6\u666F\u4F4D\u7F6E\u5DF2\u91CD\u7F6E\u3002": "Cover framing has been reset.",
      "\u7CFB\u7EDF\u97F3\u9891\u9891\u8C31": "System audio visualizer",
      "\u5728\u6A2A\u5E45\u5E95\u90E8\u663E\u793A\u968F\u7CFB\u7EDF\u58F0\u97F3\u8DF3\u52A8\u7684\u97F3\u8C31\u3002Windows \u76F4\u63A5\u8BFB\u53D6\u672C\u673A\u626C\u58F0\u5668\u5CF0\u503C\uFF0C\u4E0D\u9700\u8981\u5C4F\u5E55\u5171\u4EAB\u6743\u9650\u3002": "Shows sound-reactive bars below the banner. Windows reads local speaker levels without screen-sharing permission.",
      "\u91CD\u65B0\u8FDE\u63A5": "Reconnect",
      "\u7CFB\u7EDF\u58F0\u97F3\u5DF2\u8FDE\u63A5\uFF0C\u64AD\u653E\u97F3\u4E50\u5373\u53EF\u770B\u5230\u9891\u8C31\u8DF3\u52A8\u3002": "System audio connected. Play music to see the visualizer.",
      "\u9891\u8C31\u989C\u8272": "Visualizer color",
      "\u9ED8\u8BA4\u8DDF\u968F\u5F53\u524D\u914D\u8272\u4E3B\u9898\uFF1B\u9009\u62E9\u989C\u8272\u540E\u5C06\u56FA\u5B9A\u4F7F\u7528\u81EA\u5B9A\u4E49\u989C\u8272\u3002": "Follows the palette by default. Choose a color to use a fixed custom color.",
      "\u6062\u590D\u8DDF\u968F\u4E3B\u9898": "Use theme color",
      "\u9891\u8C31\u6837\u5F0F": "Visualizer style",
      "\u56DB\u79CD\u6837\u5F0F\u5171\u7528\u540C\u4E00\u5B89\u5168\u9AD8\u5EA6\uFF0C\u4E0D\u4F1A\u4E0E\u6A2A\u5E45\u6587\u6848\u91CD\u53E0\u3002": "All four styles share a height limit that keeps the caption clear.",
      "\u67D4\u5149\u97F3\u67F1": "Soft bars",
      "\u955C\u50CF\u8109\u51B2": "Mirrored pulse",
      "\u5706\u70B9\u58F0\u6CE2": "Sound dots",
      "\u5206\u6BB5\u5747\u8861\u5668": "Segmented equalizer",
      "\u97F3\u9891\u54CD\u5E94\u9608\u503C": "Audio response threshold",
      "\u6570\u503C\u8D8A\u4F4E\u8D8A\u7075\u654F\u3001\u8DF3\u52A8\u8D8A\u660E\u663E\uFF1B\u6570\u503C\u8D8A\u9AD8\u8D8A\u5E73\u7F13\u3002\u9AD8\u5EA6\u59CB\u7EC8\u9650\u5236\u5728\u9891\u8C31\u533A\u57DF\u5185\u3002": "Lower values react more strongly; higher values feel calmer. The visualizer always stays within its height limit.",
      "\u663C\u591C\u6A21\u5F0F": "Appearance",
      "\u81EA\u52A8\u6A21\u5F0F\u8DDF\u968F Obsidian\u3002": "Automatic mode follows Obsidian.",
      "\u8DDF\u968F Obsidian": "Follow Obsidian",
      "\u767D\u5929": "Light",
      "\u9ED1\u591C": "Dark",
      "\u6570\u636E\u6A21\u5757\u6807\u9898": "Overview title",
      "\u4F8B\u5982\uFF1A\u77E5\u8BC6\u6982\u89C8\u3001\u5199\u4F5C\u6570\u636E\u3001\u6211\u7684\u6C89\u6DC0\u3002": "For example: Vault overview, Writing stats, My collection.",
      "\u6309\u663E\u793A\u987A\u5E8F\u586B\u5199\u6307\u6807\u540D\uFF0C\u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\u3002": "Enter keys in display order, separated by commas.",
      "\u67E5\u770B\u53EF\u7528\u6307\u6807": "Available metrics",
      "\u6570\u636E\u6307\u6807": "Overview metrics",
      "\u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\uFF1Anotes\uFF08\u7B14\u8BB0\u6570\uFF09\u3001characters\uFF08\u603B\u5B57\u6570\uFF09\u3001monthUpdates\uFF08\u672C\u6708\u66F4\u65B0\uFF09\u3001activeDays\uFF08\u6C89\u6DC0\u5929\u6570\uFF09\u3001todayCharacters\uFF08\u4ECA\u65E5\u5B57\u6570\uFF09\u3001monthCharacters\uFF08\u672C\u6708\u5B57\u6570\uFF09\u3002": "Comma-separated keys: notes (note count), characters (total characters), monthUpdates (updated this month), activeDays (journal days this month), todayCharacters (today's characters), monthCharacters (this month's characters).",
      "\u5F53\u4E0B\u6A21\u5757\u6807\u9898": "Today section title",
      "\u4F8B\u5982\uFF1A\u5F53\u4E0B\u3001\u4ECA\u65E5\u8BB0\u5F55\u3001\u6B64\u523B\u3002": "For example: Today, Daily notes, Right now.",
      "\u4EBA\u751F\u6A21\u5757\u6807\u9898": "Timeline title",
      "\u663E\u793A\u5728\u65E5\u671F\u56DE\u770B\u529F\u80FD\u4E0A\u65B9\uFF0C\u4F8B\u5982\uFF1A\u4EBA\u751F\u8FDB\u5EA6\u3001\u65F6\u95F4\u6F2B\u6E38\u3002": "Shown above date browsing. For example: Life timeline, A walk through time.",
      "\u4EBA\u751F\u6A21\u5757\u5706\u5F62\u6807\u8BB0": "Timeline initials",
      "\u663E\u793A 1\u20132 \u4E2A\u5B57\uFF0C\u4F8B\u5982\uFF1A\u4EBA\u3001\u5FC6\u3001\u6211\u3002": "One or two characters, such as your initials or Me.",
      "\u5706\u5F62\u6807\u8BB0\u6587\u5B57\u989C\u8272": "Timeline initials color",
      "\u53EA\u6539\u53D8\u5706\u5F62\u6807\u8BB0\u5185\u7684\u6587\u5B57\uFF1B\u70B9\u51FB\u53F3\u4FA7\u91CD\u7F6E\u6309\u94AE\u53EF\u6062\u590D\u8DDF\u968F\u5F53\u524D\u4E3B\u9898\u3002": "Only changes the initials. Reset to follow the current theme.",
      "\u5706\u5F62\u6807\u8BB0\u5B57\u4F53": "Timeline initials font",
      "\u586B\u5199\u672C\u673A\u5DF2\u5B89\u88C5\u5B57\u4F53\u7684\u540D\u79F0\uFF1B\u9ED8\u8BA4\u4F7F\u7528\u82F9\u65B9\u7C97\u4F53\uFF0C\u7559\u7A7A\u4E5F\u4F1A\u56DE\u5230\u82F9\u65B9\u3002": "Enter an installed font name. The default is PingFang SC, with your system font as fallback.",
      "\u51FA\u751F\u65E5\u671F": "Birth date",
      "\u7528\u4E8E\u663E\u793A\u5DF2\u7ECF\u8D70\u8FC7\u7684\u5929\u6570\uFF1B\u53EA\u4FDD\u5B58\u5728\u672C\u5730\u63D2\u4EF6\u8BBE\u7F6E\u4E2D\u3002": "Used to count days lived. Stored only in local plugin settings.",
      "\u70ED\u529B\u56FE\u6807\u9898": "Activity title",
      "\u4F8B\u5982\uFF1A\u6587\u5B57\u70ED\u529B\u56FE\u3001\u5199\u4F5C\u8DB3\u8FF9\u3001\u65E5\u8BB0\u6C89\u6DC0\u3002": "For example: Writing activity, Writing trail, Journal history.",
      "\u70ED\u529B\u56FE\u5468\u6570": "Activity weeks",
      "\u663E\u793A\u6700\u8FD1 12\u201352 \u5468\u3002": "Show the last 12\u201352 weeks.",
      "\u65E5\u671F\u6EDA\u8F6E\u58F0\u97F3": "Timeline sounds",
      "\u56DE\u770B\u8FC7\u53BB\u65E5\u671F\u65F6\u64AD\u653E\u8F7B\u5FAE\u7684\u672C\u5730\u523B\u5EA6\u58F0\u3002": "Play a quiet local tick when browsing past dates.",
      "\u6EDA\u8F6E\u58F0\u97F3\u97F3\u91CF": "Timeline sound volume",
      "\u58F0\u97F3\u53EA\u5728\u64CD\u4F5C\u65E5\u671F\u6EDA\u8F6E\u65F6\u64AD\u653E\u3002": "Sound plays only while you use the timeline.",
      "\u4ECA\u65E5\u968F\u7B14\u6587\u4EF6\u5939": "Daily notes folder",
      "\u5F85\u529E\u62FE\u53D6\u6587\u4EF6\u5939": "Task source folders",
      "\u7559\u7A7A\u65F6\u626B\u63CF\u6574\u4E2A\u4ED3\u5E93\uFF1B\u9700\u8981\u9650\u5236\u8303\u56F4\u65F6\uFF0C\u6BCF\u884C\u586B\u5199\u4E00\u4E2A\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u4E5F\u53EF\u4EE5\u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\u3002\u5305\u542B\u8FD9\u4E9B\u6587\u4EF6\u5939\u53CA\u5176\u6240\u6709\u5B50\u6587\u4EF6\u5939\u3002": "Leave blank to scan the whole vault. To limit scope, enter folder paths on separate lines or separated by commas. Subfolders are included.",
      "\u7559\u7A7A = \u6574\u4E2A\u4ED3\u5E93\n\u4F8B\u5982\uFF1A\u6BCF\u65E5\u968F\u7B14\n\u9879\u76EE": "Blank = whole vault\nExample: Daily Notes\nProjects",
      "\u542F\u52A8\u65F6\u6253\u5F00\u4E3B\u9875": "Open home on startup",
      "\u5934\u50CF\u88C1\u526A\u9884\u89C8": "Avatar crop preview",
      "\u8C03\u6574\u5934\u50CF\u8303\u56F4": "Frame your avatar",
      "\u5728\u9884\u89C8\u4E2D\u4E0A\u4E0B\u62D6\u52A8\u56FE\u7247\uFF0C\u6216\u4F7F\u7528\u6ED1\u6746\u5FAE\u8C03\u3002": "Drag the image up or down, or fine-tune it with the slider.",
      "\u6062\u590D\u5C45\u4E2D": "Center image",
      "\u6253\u5F00\u6BCF\u65E5\u4E13\u6CE8\u4E3B\u9875": "Open Daily Desk",
      "\u6253\u5F00\u4E3B\u9875": "Open home",
      "\u5F53\u524D Obsidian \u6CA1\u6709\u63D0\u4F9B\u53EF\u7528\u7684\u7CFB\u7EDF\u97F3\u9891\u58F0\u9053\u3002\u8BF7\u786E\u8BA4\u5171\u4EAB\u7A97\u53E3\u4E2D\u52FE\u9009\u4E86\u7CFB\u7EDF\u97F3\u9891\u3002": "No system audio channel is available. Enable system audio in the sharing dialog if offered.",
      "\u6682\u65E0\u8BB0\u5F55": "No entries yet",
      "\u5168\u5E93\u7B14\u8BB0": "Vault notes",
      "\u6784\u6210\u7B14\u8BB0\u603B\u6570\u7684\u6700\u8FD1\u6587\u4EF6": "Recent files in your note count",
      "\u66F4\u65B0\u4E8E {0}": "Updated {0}",
      "\u5168\u5E93\u5B57\u6570": "Vault characters",
      "\u5B57\u6570\u6700\u591A\u7684\u7B14\u8BB0": "Notes with the most characters",
      "{0} \u5B57": "{0} chars",
      "\u672C\u6708\u6709\u6539\u52A8\u7B14\u8BB0": "Updated this month",
      "\u672C\u6708\u66F4\u65B0\u8FC7\u7684\u7B14\u8BB0": "Notes updated this month",
      "\u672C\u6708\u65E5\u8BB0\u5929\u6570": "Journal days this month",
      "\u672C\u6708\u5199\u4E0B\u6587\u5B57\u7684\u65E5\u8BB0": "Journal entries written this month",
      "{0} \xB7 {1} \u5B57": "{0} \xB7 {1} chars",
      "\u4ECA\u65E5\u65E5\u8BB0\u5B57\u6570": "Journal characters today",
      "\u4ECA\u5929\u7684\u6587\u5B57": "Today's writing",
      "\u672C\u6708\u65E5\u8BB0\u5B57\u6570": "Journal chars this month",
      "\u672C\u6708\u6BCF\u65E5\u6587\u5B57": "Daily writing this month",
      "\u65E0\u6CD5\u5B9A\u4F4D\u5F85\u529E\u6240\u5728\u884C\u3002": "Task line could not be located."
    };
    var defaultText2 = {
      displayName: "\u670B\u53CB",
      heroCaption: "\u628A\u559C\u6B22\u7684\u753B\u9762\uFF0C\u7559\u5728\u6BCF\u5929\u5F00\u59CB\u7684\u5730\u65B9\u3002",
      insightsTitle: "\u77E5\u8BC6\u6982\u89C8",
      todayTitle: "\u5F53\u4E0B",
      heatmapTitle: "\u6587\u5B57\u70ED\u529B\u56FE",
      lifeProgressTitle: "\u4EBA\u751F\u8FDB\u5EA6",
      lifeProgressMark: "\u4EBA"
    };
    function createI18n2(getLanguage2) {
      function language2() {
        const code = String(getLanguage2?.() || "en").toLowerCase().replace(/_/g, "-");
        return ["zh", "zh-cn", "zh-sg", "zh-hans"].includes(code) || code.startsWith("zh-hans-") ? "zh" : "en";
      }
      const locale2 = () => language2() === "zh" ? "zh-CN" : "en-US";
      function t2(key, ...values) {
        const text = language2() === "zh" ? key : messages[key] ?? key;
        return text.replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)] ?? ""));
      }
      function settingText2(settings, key) {
        return String(settings[key] || t2(defaultText2[key]));
      }
      function migrateTextSettings2(settings) {
        if (settings.textDefaultsVersion === 1) return false;
        for (const [key, oldDefault] of Object.entries(defaultText2)) {
          if (settings[key] === oldDefault || settings[key] === messages[oldDefault]) settings[key] = "";
        }
        settings.textDefaultsVersion = 1;
        return true;
      }
      const dateOptions = {
        full: { year: "numeric", month: "long", day: "numeric" },
        short: { month: "short", day: "numeric" },
        month: { month: "short" },
        year: { year: "numeric" },
        weekday: { weekday: "long" },
        updated: { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }
      };
      function formatDate2(value, style = "full") {
        const date = typeof value.toDate === "function" ? value.toDate() : value;
        return new Intl.DateTimeFormat(locale2(), dateOptions[style]).format(date);
      }
      function weekdays() {
        return Array.from({ length: 7 }, (_, index) => {
          const date = new Date(2024, 0, 1 + index, 12);
          return language2() === "zh" ? "\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u65E5"[index] : new Intl.DateTimeFormat(locale2(), { weekday: "short" }).format(date);
        });
      }
      function formatNumber2(value, compact = false) {
        if (compact && language2() === "zh") {
          if (value >= 1e4) return `${(value / 1e4).toFixed(1)}\u4E07`;
          if (value >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
        }
        return new Intl.NumberFormat(locale2(), compact ? { notation: "compact", maximumFractionDigits: 1 } : {}).format(value);
      }
      return { t: t2, language: language2, locale: locale2, settingText: settingText2, migrateTextSettings: migrateTextSettings2, formatDate: formatDate2, weekdays, formatNumber: formatNumber2 };
    }
    module2.exports = { createI18n: createI18n2, messages, defaultText: defaultText2 };
  }
});

// node_modules/ogl/src/math/functions/Vec3Func.js
function length(a) {
  let x = a[0];
  let y = a[1];
  let z = a[2];
  return Math.sqrt(x * x + y * y + z * z);
}
function copy(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  return out;
}
function set(out, x, y, z) {
  out[0] = x;
  out[1] = y;
  out[2] = z;
  return out;
}
function add(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  out[2] = a[2] + b[2];
  return out;
}
function subtract(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  out[2] = a[2] - b[2];
  return out;
}
function multiply(out, a, b) {
  out[0] = a[0] * b[0];
  out[1] = a[1] * b[1];
  out[2] = a[2] * b[2];
  return out;
}
function divide(out, a, b) {
  out[0] = a[0] / b[0];
  out[1] = a[1] / b[1];
  out[2] = a[2] / b[2];
  return out;
}
function scale(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  out[2] = a[2] * b;
  return out;
}
function distance(a, b) {
  let x = b[0] - a[0];
  let y = b[1] - a[1];
  let z = b[2] - a[2];
  return Math.sqrt(x * x + y * y + z * z);
}
function squaredDistance(a, b) {
  let x = b[0] - a[0];
  let y = b[1] - a[1];
  let z = b[2] - a[2];
  return x * x + y * y + z * z;
}
function squaredLength(a) {
  let x = a[0];
  let y = a[1];
  let z = a[2];
  return x * x + y * y + z * z;
}
function negate(out, a) {
  out[0] = -a[0];
  out[1] = -a[1];
  out[2] = -a[2];
  return out;
}
function inverse(out, a) {
  out[0] = 1 / a[0];
  out[1] = 1 / a[1];
  out[2] = 1 / a[2];
  return out;
}
function normalize(out, a) {
  let x = a[0];
  let y = a[1];
  let z = a[2];
  let len = x * x + y * y + z * z;
  if (len > 0) {
    len = 1 / Math.sqrt(len);
  }
  out[0] = a[0] * len;
  out[1] = a[1] * len;
  out[2] = a[2] * len;
  return out;
}
function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross(out, a, b) {
  let ax = a[0], ay = a[1], az = a[2];
  let bx = b[0], by = b[1], bz = b[2];
  out[0] = ay * bz - az * by;
  out[1] = az * bx - ax * bz;
  out[2] = ax * by - ay * bx;
  return out;
}
function lerp(out, a, b, t2) {
  let ax = a[0];
  let ay = a[1];
  let az = a[2];
  out[0] = ax + t2 * (b[0] - ax);
  out[1] = ay + t2 * (b[1] - ay);
  out[2] = az + t2 * (b[2] - az);
  return out;
}
function smoothLerp(out, a, b, decay, dt) {
  const exp = Math.exp(-decay * dt);
  let ax = a[0];
  let ay = a[1];
  let az = a[2];
  out[0] = b[0] + (ax - b[0]) * exp;
  out[1] = b[1] + (ay - b[1]) * exp;
  out[2] = b[2] + (az - b[2]) * exp;
  return out;
}
function transformMat4(out, a, m) {
  let x = a[0], y = a[1], z = a[2];
  let w = m[3] * x + m[7] * y + m[11] * z + m[15];
  w = w || 1;
  out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
  out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
  out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
  return out;
}
function scaleRotateMat4(out, a, m) {
  let x = a[0], y = a[1], z = a[2];
  let w = m[3] * x + m[7] * y + m[11] * z + m[15];
  w = w || 1;
  out[0] = (m[0] * x + m[4] * y + m[8] * z) / w;
  out[1] = (m[1] * x + m[5] * y + m[9] * z) / w;
  out[2] = (m[2] * x + m[6] * y + m[10] * z) / w;
  return out;
}
function transformMat3(out, a, m) {
  let x = a[0], y = a[1], z = a[2];
  out[0] = x * m[0] + y * m[3] + z * m[6];
  out[1] = x * m[1] + y * m[4] + z * m[7];
  out[2] = x * m[2] + y * m[5] + z * m[8];
  return out;
}
function transformQuat(out, a, q) {
  let x = a[0], y = a[1], z = a[2];
  let qx = q[0], qy = q[1], qz = q[2], qw = q[3];
  let uvx = qy * z - qz * y;
  let uvy = qz * x - qx * z;
  let uvz = qx * y - qy * x;
  let uuvx = qy * uvz - qz * uvy;
  let uuvy = qz * uvx - qx * uvz;
  let uuvz = qx * uvy - qy * uvx;
  let w2 = qw * 2;
  uvx *= w2;
  uvy *= w2;
  uvz *= w2;
  uuvx *= 2;
  uuvy *= 2;
  uuvz *= 2;
  out[0] = x + uvx + uuvx;
  out[1] = y + uvy + uuvy;
  out[2] = z + uvz + uuvz;
  return out;
}
function exactEquals(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}
var angle;
var init_Vec3Func = __esm({
  "node_modules/ogl/src/math/functions/Vec3Func.js"() {
    angle = /* @__PURE__ */ (function() {
      const tempA = [0, 0, 0];
      const tempB = [0, 0, 0];
      return function(a, b) {
        copy(tempA, a);
        copy(tempB, b);
        normalize(tempA, tempA);
        normalize(tempB, tempB);
        let cosine = dot(tempA, tempB);
        if (cosine > 1) {
          return 0;
        } else if (cosine < -1) {
          return Math.PI;
        } else {
          return Math.acos(cosine);
        }
      };
    })();
  }
});

// node_modules/ogl/src/math/Vec3.js
var Vec3;
var init_Vec3 = __esm({
  "node_modules/ogl/src/math/Vec3.js"() {
    init_Vec3Func();
    Vec3 = class _Vec3 extends Array {
      constructor(x = 0, y = x, z = x) {
        super(x, y, z);
        return this;
      }
      get x() {
        return this[0];
      }
      get y() {
        return this[1];
      }
      get z() {
        return this[2];
      }
      set x(v) {
        this[0] = v;
      }
      set y(v) {
        this[1] = v;
      }
      set z(v) {
        this[2] = v;
      }
      set(x, y = x, z = x) {
        if (x.length) return this.copy(x);
        set(this, x, y, z);
        return this;
      }
      copy(v) {
        copy(this, v);
        return this;
      }
      add(va, vb) {
        if (vb) add(this, va, vb);
        else add(this, this, va);
        return this;
      }
      sub(va, vb) {
        if (vb) subtract(this, va, vb);
        else subtract(this, this, va);
        return this;
      }
      multiply(v) {
        if (v.length) multiply(this, this, v);
        else scale(this, this, v);
        return this;
      }
      divide(v) {
        if (v.length) divide(this, this, v);
        else scale(this, this, 1 / v);
        return this;
      }
      inverse(v = this) {
        inverse(this, v);
        return this;
      }
      // Can't use 'length' as Array.prototype uses it
      len() {
        return length(this);
      }
      distance(v) {
        if (v) return distance(this, v);
        else return length(this);
      }
      squaredLen() {
        return squaredLength(this);
      }
      squaredDistance(v) {
        if (v) return squaredDistance(this, v);
        else return squaredLength(this);
      }
      negate(v = this) {
        negate(this, v);
        return this;
      }
      cross(va, vb) {
        if (vb) cross(this, va, vb);
        else cross(this, this, va);
        return this;
      }
      scale(v) {
        scale(this, this, v);
        return this;
      }
      normalize() {
        normalize(this, this);
        return this;
      }
      dot(v) {
        return dot(this, v);
      }
      equals(v) {
        return exactEquals(this, v);
      }
      applyMatrix3(mat3) {
        transformMat3(this, this, mat3);
        return this;
      }
      applyMatrix4(mat4) {
        transformMat4(this, this, mat4);
        return this;
      }
      scaleRotateMatrix4(mat4) {
        scaleRotateMat4(this, this, mat4);
        return this;
      }
      applyQuaternion(q) {
        transformQuat(this, this, q);
        return this;
      }
      angle(v) {
        return angle(this, v);
      }
      lerp(v, t2) {
        lerp(this, this, v, t2);
        return this;
      }
      smoothLerp(v, decay, dt) {
        smoothLerp(this, this, v, decay, dt);
        return this;
      }
      clone() {
        return new _Vec3(this[0], this[1], this[2]);
      }
      fromArray(a, o = 0) {
        this[0] = a[o];
        this[1] = a[o + 1];
        this[2] = a[o + 2];
        return this;
      }
      toArray(a = [], o = 0) {
        a[o] = this[0];
        a[o + 1] = this[1];
        a[o + 2] = this[2];
        return a;
      }
      transformDirection(mat4) {
        const x = this[0];
        const y = this[1];
        const z = this[2];
        this[0] = mat4[0] * x + mat4[4] * y + mat4[8] * z;
        this[1] = mat4[1] * x + mat4[5] * y + mat4[9] * z;
        this[2] = mat4[2] * x + mat4[6] * y + mat4[10] * z;
        return this.normalize();
      }
    };
  }
});

// node_modules/ogl/src/core/Geometry.js
var tempVec3, ID, ATTR_ID, isBoundsWarned, Geometry;
var init_Geometry = __esm({
  "node_modules/ogl/src/core/Geometry.js"() {
    init_Vec3();
    tempVec3 = /* @__PURE__ */ new Vec3();
    ID = 1;
    ATTR_ID = 1;
    isBoundsWarned = false;
    Geometry = class {
      constructor(gl, attributes = {}) {
        if (!gl.canvas) console.error("gl not passed as first argument to Geometry");
        this.gl = gl;
        this.attributes = attributes;
        this.id = ID++;
        this.VAOs = {};
        this.drawRange = { start: 0, count: 0 };
        this.instancedCount = 0;
        this.gl.renderer.bindVertexArray(null);
        this.gl.renderer.currentGeometry = null;
        this.glState = this.gl.renderer.state;
        for (let key in attributes) {
          this.addAttribute(key, attributes[key]);
        }
      }
      addAttribute(key, attr) {
        this.attributes[key] = attr;
        attr.id = ATTR_ID++;
        attr.size = attr.size || 1;
        attr.type = attr.type || (attr.data.constructor === Float32Array ? this.gl.FLOAT : attr.data.constructor === Uint16Array ? this.gl.UNSIGNED_SHORT : this.gl.UNSIGNED_INT);
        attr.target = key === "index" ? this.gl.ELEMENT_ARRAY_BUFFER : this.gl.ARRAY_BUFFER;
        attr.normalized = attr.normalized || false;
        attr.stride = attr.stride || 0;
        attr.offset = attr.offset || 0;
        attr.count = attr.count || (attr.stride ? attr.data.byteLength / attr.stride : attr.data.length / attr.size);
        attr.divisor = attr.instanced || 0;
        attr.needsUpdate = false;
        attr.usage = attr.usage || this.gl.STATIC_DRAW;
        if (!attr.buffer) {
          this.updateAttribute(attr);
        }
        if (attr.divisor) {
          this.isInstanced = true;
          if (this.instancedCount && this.instancedCount !== attr.count * attr.divisor) {
            console.warn("geometry has multiple instanced buffers of different length");
            return this.instancedCount = Math.min(this.instancedCount, attr.count * attr.divisor);
          }
          this.instancedCount = attr.count * attr.divisor;
        } else if (key === "index") {
          this.drawRange.count = attr.count;
        } else if (!this.attributes.index) {
          this.drawRange.count = Math.max(this.drawRange.count, attr.count);
        }
      }
      updateAttribute(attr) {
        const isNewBuffer = !attr.buffer;
        if (isNewBuffer) attr.buffer = this.gl.createBuffer();
        if (this.glState.boundBuffer !== attr.buffer) {
          this.gl.bindBuffer(attr.target, attr.buffer);
          this.glState.boundBuffer = attr.buffer;
        }
        if (isNewBuffer) {
          this.gl.bufferData(attr.target, attr.data, attr.usage);
        } else {
          this.gl.bufferSubData(attr.target, 0, attr.data);
        }
        attr.needsUpdate = false;
      }
      setIndex(value) {
        this.addAttribute("index", value);
      }
      setDrawRange(start, count) {
        this.drawRange.start = start;
        this.drawRange.count = count;
      }
      setInstancedCount(value) {
        this.instancedCount = value;
      }
      createVAO(program) {
        this.VAOs[program.attributeOrder] = this.gl.renderer.createVertexArray();
        this.gl.renderer.bindVertexArray(this.VAOs[program.attributeOrder]);
        this.bindAttributes(program);
      }
      bindAttributes(program) {
        program.attributeLocations.forEach((location, { name, type }) => {
          if (!this.attributes[name]) {
            console.warn(`active attribute ${name} not being supplied`);
            return;
          }
          const attr = this.attributes[name];
          this.gl.bindBuffer(attr.target, attr.buffer);
          this.glState.boundBuffer = attr.buffer;
          let numLoc = 1;
          if (type === 35674) numLoc = 2;
          if (type === 35675) numLoc = 3;
          if (type === 35676) numLoc = 4;
          const size = attr.size / numLoc;
          const stride = numLoc === 1 ? 0 : numLoc * numLoc * 4;
          const offset = numLoc === 1 ? 0 : numLoc * 4;
          for (let i = 0; i < numLoc; i++) {
            this.gl.vertexAttribPointer(location + i, size, attr.type, attr.normalized, attr.stride + stride, attr.offset + i * offset);
            this.gl.enableVertexAttribArray(location + i);
            this.gl.renderer.vertexAttribDivisor(location + i, attr.divisor);
          }
        });
        if (this.attributes.index) this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, this.attributes.index.buffer);
      }
      draw({ program, mode = this.gl.TRIANGLES }) {
        if (this.gl.renderer.currentGeometry !== `${this.id}_${program.attributeOrder}`) {
          if (!this.VAOs[program.attributeOrder]) this.createVAO(program);
          this.gl.renderer.bindVertexArray(this.VAOs[program.attributeOrder]);
          this.gl.renderer.currentGeometry = `${this.id}_${program.attributeOrder}`;
        }
        program.attributeLocations.forEach((location, { name }) => {
          const attr = this.attributes[name];
          if (attr.needsUpdate) this.updateAttribute(attr);
        });
        let indexBytesPerElement = 2;
        if (this.attributes.index?.type === this.gl.UNSIGNED_INT) indexBytesPerElement = 4;
        if (this.isInstanced) {
          if (this.attributes.index) {
            this.gl.renderer.drawElementsInstanced(
              mode,
              this.drawRange.count,
              this.attributes.index.type,
              this.attributes.index.offset + this.drawRange.start * indexBytesPerElement,
              this.instancedCount
            );
          } else {
            this.gl.renderer.drawArraysInstanced(mode, this.drawRange.start, this.drawRange.count, this.instancedCount);
          }
        } else {
          if (this.attributes.index) {
            this.gl.drawElements(
              mode,
              this.drawRange.count,
              this.attributes.index.type,
              this.attributes.index.offset + this.drawRange.start * indexBytesPerElement
            );
          } else {
            this.gl.drawArrays(mode, this.drawRange.start, this.drawRange.count);
          }
        }
      }
      getPosition() {
        const attr = this.attributes.position;
        if (attr.data) return attr;
        if (isBoundsWarned) return;
        console.warn("No position buffer data found to compute bounds");
        return isBoundsWarned = true;
      }
      computeBoundingBox(attr) {
        if (!attr) attr = this.getPosition();
        const array = attr.data;
        const stride = attr.size;
        if (!this.bounds) {
          this.bounds = {
            min: new Vec3(),
            max: new Vec3(),
            center: new Vec3(),
            scale: new Vec3(),
            radius: Infinity
          };
        }
        const min = this.bounds.min;
        const max = this.bounds.max;
        const center = this.bounds.center;
        const scale5 = this.bounds.scale;
        min.set(Infinity);
        max.set(-Infinity);
        for (let i = 0, l = array.length; i < l; i += stride) {
          const x = array[i];
          const y = array[i + 1];
          const z = array[i + 2];
          min.x = Math.min(x, min.x);
          min.y = Math.min(y, min.y);
          min.z = Math.min(z, min.z);
          max.x = Math.max(x, max.x);
          max.y = Math.max(y, max.y);
          max.z = Math.max(z, max.z);
        }
        scale5.sub(max, min);
        center.add(min, max).divide(2);
      }
      computeBoundingSphere(attr) {
        if (!attr) attr = this.getPosition();
        const array = attr.data;
        const stride = attr.size;
        if (!this.bounds) this.computeBoundingBox(attr);
        let maxRadiusSq = 0;
        for (let i = 0, l = array.length; i < l; i += stride) {
          tempVec3.fromArray(array, i);
          maxRadiusSq = Math.max(maxRadiusSq, this.bounds.center.squaredDistance(tempVec3));
        }
        this.bounds.radius = Math.sqrt(maxRadiusSq);
      }
      remove() {
        for (let key in this.VAOs) {
          this.gl.renderer.deleteVertexArray(this.VAOs[key]);
          delete this.VAOs[key];
        }
        for (let key in this.attributes) {
          this.gl.deleteBuffer(this.attributes[key].buffer);
          delete this.attributes[key];
        }
      }
    };
  }
});

// node_modules/ogl/src/core/Program.js
function setUniform(gl, type, location, value) {
  value = value.length ? flatten(value) : value;
  const setValue = gl.renderer.state.uniformLocations.get(location);
  if (value.length) {
    if (setValue === void 0 || setValue.length !== value.length) {
      gl.renderer.state.uniformLocations.set(location, value.slice(0));
    } else {
      if (arraysEqual(setValue, value)) return;
      setValue.set ? setValue.set(value) : setArray(setValue, value);
      gl.renderer.state.uniformLocations.set(location, setValue);
    }
  } else {
    if (setValue === value) return;
    gl.renderer.state.uniformLocations.set(location, value);
  }
  switch (type) {
    case 5126:
      return value.length ? gl.uniform1fv(location, value) : gl.uniform1f(location, value);
    // FLOAT
    case 35664:
      return gl.uniform2fv(location, value);
    // FLOAT_VEC2
    case 35665:
      return gl.uniform3fv(location, value);
    // FLOAT_VEC3
    case 35666:
      return gl.uniform4fv(location, value);
    // FLOAT_VEC4
    case 35670:
    // BOOL
    case 5124:
    // INT
    case 35678:
    // SAMPLER_2D
    case 36306:
    // U_SAMPLER_2D
    case 35680:
    // SAMPLER_CUBE
    case 36289:
      return value.length ? gl.uniform1iv(location, value) : gl.uniform1i(location, value);
    // SAMPLER_CUBE
    case 35671:
    // BOOL_VEC2
    case 35667:
      return gl.uniform2iv(location, value);
    // INT_VEC2
    case 35672:
    // BOOL_VEC3
    case 35668:
      return gl.uniform3iv(location, value);
    // INT_VEC3
    case 35673:
    // BOOL_VEC4
    case 35669:
      return gl.uniform4iv(location, value);
    // INT_VEC4
    case 35674:
      return gl.uniformMatrix2fv(location, false, value);
    // FLOAT_MAT2
    case 35675:
      return gl.uniformMatrix3fv(location, false, value);
    // FLOAT_MAT3
    case 35676:
      return gl.uniformMatrix4fv(location, false, value);
  }
}
function addLineNumbers(string) {
  let lines = string.split("\n");
  for (let i = 0; i < lines.length; i++) {
    lines[i] = i + 1 + ": " + lines[i];
  }
  return lines.join("\n");
}
function flatten(a) {
  const arrayLen = a.length;
  const valueLen = a[0].length;
  if (valueLen === void 0) return a;
  const length3 = arrayLen * valueLen;
  let value = arrayCacheF32[length3];
  if (!value) arrayCacheF32[length3] = value = new Float32Array(length3);
  for (let i = 0; i < arrayLen; i++) value.set(a[i], i * valueLen);
  return value;
}
function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0, l = a.length; i < l; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}
function setArray(a, b) {
  for (let i = 0, l = a.length; i < l; i++) {
    a[i] = b[i];
  }
}
function warn(message) {
  if (warnCount > 100) return;
  console.warn(message);
  warnCount++;
  if (warnCount > 100) console.warn("More than 100 program warnings - stopping logs.");
}
var ID2, arrayCacheF32, Program, warnCount;
var init_Program = __esm({
  "node_modules/ogl/src/core/Program.js"() {
    ID2 = 1;
    arrayCacheF32 = {};
    Program = class {
      constructor(gl, {
        vertex,
        fragment,
        uniforms = {},
        transparent = false,
        cullFace = gl.BACK,
        frontFace = gl.CCW,
        depthTest = true,
        depthWrite = true,
        depthFunc = gl.LEQUAL
      } = {}) {
        if (!gl.canvas) console.error("gl not passed as first argument to Program");
        this.gl = gl;
        this.uniforms = uniforms;
        this.id = ID2++;
        if (!vertex) console.warn("vertex shader not supplied");
        if (!fragment) console.warn("fragment shader not supplied");
        this.transparent = transparent;
        this.cullFace = cullFace;
        this.frontFace = frontFace;
        this.depthTest = depthTest;
        this.depthWrite = depthWrite;
        this.depthFunc = depthFunc;
        this.blendFunc = {};
        this.blendEquation = {};
        this.stencilFunc = {};
        this.stencilOp = {};
        if (this.transparent && !this.blendFunc.src) {
          if (this.gl.renderer.premultipliedAlpha) this.setBlendFunc(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA);
          else this.setBlendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA);
        }
        this.vertexShader = gl.createShader(gl.VERTEX_SHADER);
        this.fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
        this.program = gl.createProgram();
        gl.attachShader(this.program, this.vertexShader);
        gl.attachShader(this.program, this.fragmentShader);
        this.setShaders({ vertex, fragment });
      }
      setShaders({ vertex, fragment }) {
        if (vertex) {
          this.gl.shaderSource(this.vertexShader, vertex);
          this.gl.compileShader(this.vertexShader);
          if (this.gl.getShaderInfoLog(this.vertexShader) !== "") {
            console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${addLineNumbers(vertex)}`);
          }
        }
        if (fragment) {
          this.gl.shaderSource(this.fragmentShader, fragment);
          this.gl.compileShader(this.fragmentShader);
          if (this.gl.getShaderInfoLog(this.fragmentShader) !== "") {
            console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${addLineNumbers(fragment)}`);
          }
        }
        this.gl.linkProgram(this.program);
        if (!this.gl.getProgramParameter(this.program, this.gl.LINK_STATUS)) {
          return console.warn(this.gl.getProgramInfoLog(this.program));
        }
        this.uniformLocations = /* @__PURE__ */ new Map();
        let numUniforms = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_UNIFORMS);
        for (let uIndex = 0; uIndex < numUniforms; uIndex++) {
          let uniform = this.gl.getActiveUniform(this.program, uIndex);
          this.uniformLocations.set(uniform, this.gl.getUniformLocation(this.program, uniform.name));
          const split = uniform.name.match(/(\w+)/g);
          uniform.uniformName = split[0];
          uniform.nameComponents = split.slice(1);
        }
        this.attributeLocations = /* @__PURE__ */ new Map();
        const locations = [];
        const numAttribs = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_ATTRIBUTES);
        for (let aIndex = 0; aIndex < numAttribs; aIndex++) {
          const attribute = this.gl.getActiveAttrib(this.program, aIndex);
          const location = this.gl.getAttribLocation(this.program, attribute.name);
          if (location === -1) continue;
          locations[location] = attribute.name;
          this.attributeLocations.set(attribute, location);
        }
        this.attributeOrder = locations.join("");
      }
      setBlendFunc(src, dst, srcAlpha, dstAlpha) {
        this.blendFunc.src = src;
        this.blendFunc.dst = dst;
        this.blendFunc.srcAlpha = srcAlpha;
        this.blendFunc.dstAlpha = dstAlpha;
        if (src) this.transparent = true;
      }
      setBlendEquation(modeRGB, modeAlpha) {
        this.blendEquation.modeRGB = modeRGB;
        this.blendEquation.modeAlpha = modeAlpha;
      }
      setStencilFunc(func, ref, mask) {
        this.stencilRef = ref;
        this.stencilFunc.func = func;
        this.stencilFunc.ref = ref;
        this.stencilFunc.mask = mask;
      }
      setStencilOp(stencilFail, depthFail, depthPass) {
        this.stencilOp.stencilFail = stencilFail;
        this.stencilOp.depthFail = depthFail;
        this.stencilOp.depthPass = depthPass;
      }
      applyState() {
        if (this.depthTest) this.gl.renderer.enable(this.gl.DEPTH_TEST);
        else this.gl.renderer.disable(this.gl.DEPTH_TEST);
        if (this.cullFace) this.gl.renderer.enable(this.gl.CULL_FACE);
        else this.gl.renderer.disable(this.gl.CULL_FACE);
        if (this.blendFunc.src) this.gl.renderer.enable(this.gl.BLEND);
        else this.gl.renderer.disable(this.gl.BLEND);
        if (this.cullFace) this.gl.renderer.setCullFace(this.cullFace);
        this.gl.renderer.setFrontFace(this.frontFace);
        this.gl.renderer.setDepthMask(this.depthWrite);
        this.gl.renderer.setDepthFunc(this.depthFunc);
        if (this.blendFunc.src) this.gl.renderer.setBlendFunc(this.blendFunc.src, this.blendFunc.dst, this.blendFunc.srcAlpha, this.blendFunc.dstAlpha);
        this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB, this.blendEquation.modeAlpha);
        if (this.stencilFunc.func || this.stencilOp.stencilFail) this.gl.renderer.enable(this.gl.STENCIL_TEST);
        else this.gl.renderer.disable(this.gl.STENCIL_TEST);
        this.gl.renderer.setStencilFunc(this.stencilFunc.func, this.stencilFunc.ref, this.stencilFunc.mask);
        this.gl.renderer.setStencilOp(this.stencilOp.stencilFail, this.stencilOp.depthFail, this.stencilOp.depthPass);
      }
      use({ flipFaces = false } = {}) {
        let textureUnit = -1;
        const programActive = this.gl.renderer.state.currentProgram === this.id;
        if (!programActive) {
          this.gl.useProgram(this.program);
          this.gl.renderer.state.currentProgram = this.id;
        }
        this.uniformLocations.forEach((location, activeUniform) => {
          let uniform = this.uniforms[activeUniform.uniformName];
          for (const component of activeUniform.nameComponents) {
            if (!uniform) break;
            if (component in uniform) {
              uniform = uniform[component];
            } else if (Array.isArray(uniform.value)) {
              break;
            } else {
              uniform = void 0;
              break;
            }
          }
          if (!uniform) {
            return warn(`Active uniform ${activeUniform.name} has not been supplied`);
          }
          if (uniform && uniform.value === void 0) {
            return warn(`${activeUniform.name} uniform is missing a value parameter`);
          }
          if (uniform.value.texture) {
            textureUnit = textureUnit + 1;
            uniform.value.update(textureUnit);
            return setUniform(this.gl, activeUniform.type, location, textureUnit);
          }
          if (uniform.value.length && uniform.value[0].texture) {
            const textureUnits = [];
            uniform.value.forEach((value) => {
              textureUnit = textureUnit + 1;
              value.update(textureUnit);
              textureUnits.push(textureUnit);
            });
            return setUniform(this.gl, activeUniform.type, location, textureUnits);
          }
          setUniform(this.gl, activeUniform.type, location, uniform.value);
        });
        this.applyState();
        if (flipFaces) this.gl.renderer.setFrontFace(this.frontFace === this.gl.CCW ? this.gl.CW : this.gl.CCW);
      }
      remove() {
        this.gl.deleteProgram(this.program);
      }
    };
    warnCount = 0;
  }
});

// node_modules/ogl/src/core/Renderer.js
var tempVec32, ID3, Renderer;
var init_Renderer = __esm({
  "node_modules/ogl/src/core/Renderer.js"() {
    init_Vec3();
    tempVec32 = /* @__PURE__ */ new Vec3();
    ID3 = 1;
    Renderer = class {
      constructor({
        canvas = document.createElement("canvas"),
        width = 300,
        height = 150,
        dpr = 1,
        alpha = false,
        depth = true,
        stencil = false,
        antialias = false,
        premultipliedAlpha = false,
        preserveDrawingBuffer = false,
        powerPreference = "default",
        autoClear = true,
        webgl = 2
      } = {}) {
        const attributes = { alpha, depth, stencil, antialias, premultipliedAlpha, preserveDrawingBuffer, powerPreference };
        this.dpr = dpr;
        this.alpha = alpha;
        this.color = true;
        this.depth = depth;
        this.stencil = stencil;
        this.premultipliedAlpha = premultipliedAlpha;
        this.autoClear = autoClear;
        this.id = ID3++;
        if (webgl === 2) this.gl = canvas.getContext("webgl2", attributes);
        this.isWebgl2 = !!this.gl;
        if (!this.gl) this.gl = canvas.getContext("webgl", attributes);
        if (!this.gl) console.error("unable to create webgl context");
        this.gl.renderer = this;
        this.setSize(width, height);
        this.state = {};
        this.state.blendFunc = { src: this.gl.ONE, dst: this.gl.ZERO };
        this.state.blendEquation = { modeRGB: this.gl.FUNC_ADD };
        this.state.cullFace = false;
        this.state.frontFace = this.gl.CCW;
        this.state.depthMask = true;
        this.state.depthFunc = this.gl.LEQUAL;
        this.state.premultiplyAlpha = false;
        this.state.flipY = false;
        this.state.unpackAlignment = 4;
        this.state.framebuffer = null;
        this.state.viewport = { x: 0, y: 0, width: null, height: null };
        this.state.textureUnits = [];
        this.state.activeTextureUnit = 0;
        this.state.boundBuffer = null;
        this.state.uniformLocations = /* @__PURE__ */ new Map();
        this.state.currentProgram = null;
        this.extensions = {};
        if (this.isWebgl2) {
          this.getExtension("EXT_color_buffer_float");
          this.getExtension("OES_texture_float_linear");
        } else {
          this.getExtension("OES_texture_float");
          this.getExtension("OES_texture_float_linear");
          this.getExtension("OES_texture_half_float");
          this.getExtension("OES_texture_half_float_linear");
          this.getExtension("OES_element_index_uint");
          this.getExtension("OES_standard_derivatives");
          this.getExtension("EXT_sRGB");
          this.getExtension("WEBGL_depth_texture");
          this.getExtension("WEBGL_draw_buffers");
        }
        this.getExtension("WEBGL_compressed_texture_astc");
        this.getExtension("EXT_texture_compression_bptc");
        this.getExtension("WEBGL_compressed_texture_s3tc");
        this.getExtension("WEBGL_compressed_texture_etc1");
        this.getExtension("WEBGL_compressed_texture_pvrtc");
        this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        this.vertexAttribDivisor = this.getExtension("ANGLE_instanced_arrays", "vertexAttribDivisor", "vertexAttribDivisorANGLE");
        this.drawArraysInstanced = this.getExtension("ANGLE_instanced_arrays", "drawArraysInstanced", "drawArraysInstancedANGLE");
        this.drawElementsInstanced = this.getExtension("ANGLE_instanced_arrays", "drawElementsInstanced", "drawElementsInstancedANGLE");
        this.createVertexArray = this.getExtension("OES_vertex_array_object", "createVertexArray", "createVertexArrayOES");
        this.bindVertexArray = this.getExtension("OES_vertex_array_object", "bindVertexArray", "bindVertexArrayOES");
        this.deleteVertexArray = this.getExtension("OES_vertex_array_object", "deleteVertexArray", "deleteVertexArrayOES");
        this.drawBuffers = this.getExtension("WEBGL_draw_buffers", "drawBuffers", "drawBuffersWEBGL");
        this.parameters = {};
        this.parameters.maxTextureUnits = this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
        this.parameters.maxAnisotropy = this.getExtension("EXT_texture_filter_anisotropic") ? this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0;
      }
      setSize(width, height) {
        this.width = width;
        this.height = height;
        this.gl.canvas.width = width * this.dpr;
        this.gl.canvas.height = height * this.dpr;
        if (!this.gl.canvas.style) return;
        Object.assign(this.gl.canvas.style, {
          width: width + "px",
          height: height + "px"
        });
      }
      setViewport(width, height, x = 0, y = 0) {
        if (this.state.viewport.width === width && this.state.viewport.height === height) return;
        this.state.viewport.width = width;
        this.state.viewport.height = height;
        this.state.viewport.x = x;
        this.state.viewport.y = y;
        this.gl.viewport(x, y, width, height);
      }
      setScissor(width, height, x = 0, y = 0) {
        this.gl.scissor(x, y, width, height);
      }
      enable(id) {
        if (this.state[id] === true) return;
        this.gl.enable(id);
        this.state[id] = true;
      }
      disable(id) {
        if (this.state[id] === false) return;
        this.gl.disable(id);
        this.state[id] = false;
      }
      setBlendFunc(src, dst, srcAlpha, dstAlpha) {
        if (this.state.blendFunc.src === src && this.state.blendFunc.dst === dst && this.state.blendFunc.srcAlpha === srcAlpha && this.state.blendFunc.dstAlpha === dstAlpha)
          return;
        this.state.blendFunc.src = src;
        this.state.blendFunc.dst = dst;
        this.state.blendFunc.srcAlpha = srcAlpha;
        this.state.blendFunc.dstAlpha = dstAlpha;
        if (srcAlpha !== void 0) this.gl.blendFuncSeparate(src, dst, srcAlpha, dstAlpha);
        else this.gl.blendFunc(src, dst);
      }
      setBlendEquation(modeRGB, modeAlpha) {
        modeRGB = modeRGB || this.gl.FUNC_ADD;
        if (this.state.blendEquation.modeRGB === modeRGB && this.state.blendEquation.modeAlpha === modeAlpha) return;
        this.state.blendEquation.modeRGB = modeRGB;
        this.state.blendEquation.modeAlpha = modeAlpha;
        if (modeAlpha !== void 0) this.gl.blendEquationSeparate(modeRGB, modeAlpha);
        else this.gl.blendEquation(modeRGB);
      }
      setCullFace(value) {
        if (this.state.cullFace === value) return;
        this.state.cullFace = value;
        this.gl.cullFace(value);
      }
      setFrontFace(value) {
        if (this.state.frontFace === value) return;
        this.state.frontFace = value;
        this.gl.frontFace(value);
      }
      setDepthMask(value) {
        if (this.state.depthMask === value) return;
        this.state.depthMask = value;
        this.gl.depthMask(value);
      }
      setDepthFunc(value) {
        if (this.state.depthFunc === value) return;
        this.state.depthFunc = value;
        this.gl.depthFunc(value);
      }
      setStencilMask(value) {
        if (this.state.stencilMask === value) return;
        this.state.stencilMask = value;
        this.gl.stencilMask(value);
      }
      setStencilFunc(func, ref, mask) {
        if (this.state.stencilFunc === func && this.state.stencilRef === ref && this.state.stencilFuncMask === mask) return;
        this.state.stencilFunc = func || this.gl.ALWAYS;
        this.state.stencilRef = ref || 0;
        this.state.stencilFuncMask = mask || 0;
        this.gl.stencilFunc(func || this.gl.ALWAYS, ref || 0, mask || 0);
      }
      setStencilOp(stencilFail, depthFail, depthPass) {
        if (this.state.stencilFail === stencilFail && this.state.stencilDepthFail === depthFail && this.state.stencilDepthPass === depthPass) return;
        this.state.stencilFail = stencilFail;
        this.state.stencilDepthFail = depthFail;
        this.state.stencilDepthPass = depthPass;
        this.gl.stencilOp(stencilFail, depthFail, depthPass);
      }
      activeTexture(value) {
        if (this.state.activeTextureUnit === value) return;
        this.state.activeTextureUnit = value;
        this.gl.activeTexture(this.gl.TEXTURE0 + value);
      }
      bindFramebuffer({ target = this.gl.FRAMEBUFFER, buffer = null } = {}) {
        if (this.state.framebuffer === buffer) return;
        this.state.framebuffer = buffer;
        this.gl.bindFramebuffer(target, buffer);
      }
      getExtension(extension, webgl2Func, extFunc) {
        if (webgl2Func && this.gl[webgl2Func]) return this.gl[webgl2Func].bind(this.gl);
        if (!this.extensions[extension]) {
          this.extensions[extension] = this.gl.getExtension(extension);
        }
        if (!webgl2Func) return this.extensions[extension];
        if (!this.extensions[extension]) return null;
        return this.extensions[extension][extFunc].bind(this.extensions[extension]);
      }
      sortOpaque(a, b) {
        if (a.renderOrder !== b.renderOrder) {
          return a.renderOrder - b.renderOrder;
        } else if (a.program.id !== b.program.id) {
          return a.program.id - b.program.id;
        } else if (a.zDepth !== b.zDepth) {
          return a.zDepth - b.zDepth;
        } else {
          return b.id - a.id;
        }
      }
      sortTransparent(a, b) {
        if (a.renderOrder !== b.renderOrder) {
          return a.renderOrder - b.renderOrder;
        }
        if (a.zDepth !== b.zDepth) {
          return b.zDepth - a.zDepth;
        } else {
          return b.id - a.id;
        }
      }
      sortUI(a, b) {
        if (a.renderOrder !== b.renderOrder) {
          return a.renderOrder - b.renderOrder;
        } else if (a.program.id !== b.program.id) {
          return a.program.id - b.program.id;
        } else {
          return b.id - a.id;
        }
      }
      getRenderList({ scene, camera, frustumCull, sort }) {
        let renderList = [];
        if (camera && frustumCull) camera.updateFrustum();
        scene.traverse((node) => {
          if (!node.visible) return true;
          if (!node.draw) return;
          if (frustumCull && node.frustumCulled && camera) {
            if (!camera.frustumIntersectsMesh(node)) return;
          }
          renderList.push(node);
        });
        if (sort) {
          const opaque = [];
          const transparent = [];
          const ui = [];
          renderList.forEach((node) => {
            if (!node.program.transparent) {
              opaque.push(node);
            } else if (node.program.depthTest) {
              transparent.push(node);
            } else {
              ui.push(node);
            }
            node.zDepth = 0;
            if (node.renderOrder !== 0 || !node.program.depthTest || !camera) return;
            node.worldMatrix.getTranslation(tempVec32);
            tempVec32.applyMatrix4(camera.projectionViewMatrix);
            node.zDepth = tempVec32.z;
          });
          opaque.sort(this.sortOpaque);
          transparent.sort(this.sortTransparent);
          ui.sort(this.sortUI);
          renderList = opaque.concat(transparent, ui);
        }
        return renderList;
      }
      render({ scene, camera, target = null, update = true, sort = true, frustumCull = true, clear }) {
        if (target === null) {
          this.bindFramebuffer();
          this.setViewport(this.width * this.dpr, this.height * this.dpr);
        } else {
          this.bindFramebuffer(target);
          this.setViewport(target.width, target.height);
        }
        if (clear || this.autoClear && clear !== false) {
          if (this.depth && (!target || target.depth)) {
            this.enable(this.gl.DEPTH_TEST);
            this.setDepthMask(true);
          }
          if (this.stencil || (!target || target.stencil)) {
            this.enable(this.gl.STENCIL_TEST);
            this.setStencilMask(255);
          }
          this.gl.clear(
            (this.color ? this.gl.COLOR_BUFFER_BIT : 0) | (this.depth ? this.gl.DEPTH_BUFFER_BIT : 0) | (this.stencil ? this.gl.STENCIL_BUFFER_BIT : 0)
          );
        }
        if (update) scene.updateMatrixWorld();
        if (camera) camera.updateMatrixWorld();
        const renderList = this.getRenderList({ scene, camera, frustumCull, sort });
        renderList.forEach((node) => {
          node.draw({ camera });
        });
      }
    };
  }
});

// node_modules/ogl/src/math/functions/Vec4Func.js
function copy2(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  return out;
}
function set2(out, x, y, z, w) {
  out[0] = x;
  out[1] = y;
  out[2] = z;
  out[3] = w;
  return out;
}
function normalize2(out, a) {
  let x = a[0];
  let y = a[1];
  let z = a[2];
  let w = a[3];
  let len = x * x + y * y + z * z + w * w;
  if (len > 0) {
    len = 1 / Math.sqrt(len);
  }
  out[0] = x * len;
  out[1] = y * len;
  out[2] = z * len;
  out[3] = w * len;
  return out;
}
function dot2(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
}
var init_Vec4Func = __esm({
  "node_modules/ogl/src/math/functions/Vec4Func.js"() {
  }
});

// node_modules/ogl/src/math/functions/QuatFunc.js
function identity(out) {
  out[0] = 0;
  out[1] = 0;
  out[2] = 0;
  out[3] = 1;
  return out;
}
function setAxisAngle(out, axis, rad) {
  rad = rad * 0.5;
  let s = Math.sin(rad);
  out[0] = s * axis[0];
  out[1] = s * axis[1];
  out[2] = s * axis[2];
  out[3] = Math.cos(rad);
  return out;
}
function multiply2(out, a, b) {
  let ax = a[0], ay = a[1], az = a[2], aw = a[3];
  let bx = b[0], by = b[1], bz = b[2], bw = b[3];
  out[0] = ax * bw + aw * bx + ay * bz - az * by;
  out[1] = ay * bw + aw * by + az * bx - ax * bz;
  out[2] = az * bw + aw * bz + ax * by - ay * bx;
  out[3] = aw * bw - ax * bx - ay * by - az * bz;
  return out;
}
function rotateX(out, a, rad) {
  rad *= 0.5;
  let ax = a[0], ay = a[1], az = a[2], aw = a[3];
  let bx = Math.sin(rad), bw = Math.cos(rad);
  out[0] = ax * bw + aw * bx;
  out[1] = ay * bw + az * bx;
  out[2] = az * bw - ay * bx;
  out[3] = aw * bw - ax * bx;
  return out;
}
function rotateY(out, a, rad) {
  rad *= 0.5;
  let ax = a[0], ay = a[1], az = a[2], aw = a[3];
  let by = Math.sin(rad), bw = Math.cos(rad);
  out[0] = ax * bw - az * by;
  out[1] = ay * bw + aw * by;
  out[2] = az * bw + ax * by;
  out[3] = aw * bw - ay * by;
  return out;
}
function rotateZ(out, a, rad) {
  rad *= 0.5;
  let ax = a[0], ay = a[1], az = a[2], aw = a[3];
  let bz = Math.sin(rad), bw = Math.cos(rad);
  out[0] = ax * bw + ay * bz;
  out[1] = ay * bw - ax * bz;
  out[2] = az * bw + aw * bz;
  out[3] = aw * bw - az * bz;
  return out;
}
function slerp(out, a, b, t2) {
  let ax = a[0], ay = a[1], az = a[2], aw = a[3];
  let bx = b[0], by = b[1], bz = b[2], bw = b[3];
  let omega, cosom, sinom, scale0, scale1;
  cosom = ax * bx + ay * by + az * bz + aw * bw;
  if (cosom < 0) {
    cosom = -cosom;
    bx = -bx;
    by = -by;
    bz = -bz;
    bw = -bw;
  }
  if (1 - cosom > 1e-6) {
    omega = Math.acos(cosom);
    sinom = Math.sin(omega);
    scale0 = Math.sin((1 - t2) * omega) / sinom;
    scale1 = Math.sin(t2 * omega) / sinom;
  } else {
    scale0 = 1 - t2;
    scale1 = t2;
  }
  out[0] = scale0 * ax + scale1 * bx;
  out[1] = scale0 * ay + scale1 * by;
  out[2] = scale0 * az + scale1 * bz;
  out[3] = scale0 * aw + scale1 * bw;
  return out;
}
function invert(out, a) {
  let a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
  let dot4 = a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3;
  let invDot = dot4 ? 1 / dot4 : 0;
  out[0] = -a0 * invDot;
  out[1] = -a1 * invDot;
  out[2] = -a2 * invDot;
  out[3] = a3 * invDot;
  return out;
}
function conjugate(out, a) {
  out[0] = -a[0];
  out[1] = -a[1];
  out[2] = -a[2];
  out[3] = a[3];
  return out;
}
function fromMat3(out, m) {
  let fTrace = m[0] + m[4] + m[8];
  let fRoot;
  if (fTrace > 0) {
    fRoot = Math.sqrt(fTrace + 1);
    out[3] = 0.5 * fRoot;
    fRoot = 0.5 / fRoot;
    out[0] = (m[5] - m[7]) * fRoot;
    out[1] = (m[6] - m[2]) * fRoot;
    out[2] = (m[1] - m[3]) * fRoot;
  } else {
    let i = 0;
    if (m[4] > m[0]) i = 1;
    if (m[8] > m[i * 3 + i]) i = 2;
    let j = (i + 1) % 3;
    let k = (i + 2) % 3;
    fRoot = Math.sqrt(m[i * 3 + i] - m[j * 3 + j] - m[k * 3 + k] + 1);
    out[i] = 0.5 * fRoot;
    fRoot = 0.5 / fRoot;
    out[3] = (m[j * 3 + k] - m[k * 3 + j]) * fRoot;
    out[j] = (m[j * 3 + i] + m[i * 3 + j]) * fRoot;
    out[k] = (m[k * 3 + i] + m[i * 3 + k]) * fRoot;
  }
  return out;
}
function fromEuler(out, euler, order = "YXZ") {
  let sx = Math.sin(euler[0] * 0.5);
  let cx = Math.cos(euler[0] * 0.5);
  let sy = Math.sin(euler[1] * 0.5);
  let cy = Math.cos(euler[1] * 0.5);
  let sz = Math.sin(euler[2] * 0.5);
  let cz = Math.cos(euler[2] * 0.5);
  if (order === "XYZ") {
    out[0] = sx * cy * cz + cx * sy * sz;
    out[1] = cx * sy * cz - sx * cy * sz;
    out[2] = cx * cy * sz + sx * sy * cz;
    out[3] = cx * cy * cz - sx * sy * sz;
  } else if (order === "YXZ") {
    out[0] = sx * cy * cz + cx * sy * sz;
    out[1] = cx * sy * cz - sx * cy * sz;
    out[2] = cx * cy * sz - sx * sy * cz;
    out[3] = cx * cy * cz + sx * sy * sz;
  } else if (order === "ZXY") {
    out[0] = sx * cy * cz - cx * sy * sz;
    out[1] = cx * sy * cz + sx * cy * sz;
    out[2] = cx * cy * sz + sx * sy * cz;
    out[3] = cx * cy * cz - sx * sy * sz;
  } else if (order === "ZYX") {
    out[0] = sx * cy * cz - cx * sy * sz;
    out[1] = cx * sy * cz + sx * cy * sz;
    out[2] = cx * cy * sz - sx * sy * cz;
    out[3] = cx * cy * cz + sx * sy * sz;
  } else if (order === "YZX") {
    out[0] = sx * cy * cz + cx * sy * sz;
    out[1] = cx * sy * cz + sx * cy * sz;
    out[2] = cx * cy * sz - sx * sy * cz;
    out[3] = cx * cy * cz - sx * sy * sz;
  } else if (order === "XZY") {
    out[0] = sx * cy * cz - cx * sy * sz;
    out[1] = cx * sy * cz - sx * cy * sz;
    out[2] = cx * cy * sz + sx * sy * cz;
    out[3] = cx * cy * cz + sx * sy * sz;
  }
  return out;
}
var copy3, set3, dot3, normalize3;
var init_QuatFunc = __esm({
  "node_modules/ogl/src/math/functions/QuatFunc.js"() {
    init_Vec4Func();
    copy3 = copy2;
    set3 = set2;
    dot3 = dot2;
    normalize3 = normalize2;
  }
});

// node_modules/ogl/src/math/Quat.js
var Quat;
var init_Quat = __esm({
  "node_modules/ogl/src/math/Quat.js"() {
    init_QuatFunc();
    Quat = class extends Array {
      constructor(x = 0, y = 0, z = 0, w = 1) {
        super(x, y, z, w);
        this.onChange = () => {
        };
        this._target = this;
        const triggerProps = ["0", "1", "2", "3"];
        return new Proxy(this, {
          set(target, property) {
            const success = Reflect.set(...arguments);
            if (success && triggerProps.includes(property)) target.onChange();
            return success;
          }
        });
      }
      get x() {
        return this[0];
      }
      get y() {
        return this[1];
      }
      get z() {
        return this[2];
      }
      get w() {
        return this[3];
      }
      set x(v) {
        this._target[0] = v;
        this.onChange();
      }
      set y(v) {
        this._target[1] = v;
        this.onChange();
      }
      set z(v) {
        this._target[2] = v;
        this.onChange();
      }
      set w(v) {
        this._target[3] = v;
        this.onChange();
      }
      identity() {
        identity(this._target);
        this.onChange();
        return this;
      }
      set(x, y, z, w) {
        if (x.length) return this.copy(x);
        set3(this._target, x, y, z, w);
        this.onChange();
        return this;
      }
      rotateX(a) {
        rotateX(this._target, this._target, a);
        this.onChange();
        return this;
      }
      rotateY(a) {
        rotateY(this._target, this._target, a);
        this.onChange();
        return this;
      }
      rotateZ(a) {
        rotateZ(this._target, this._target, a);
        this.onChange();
        return this;
      }
      inverse(q = this._target) {
        invert(this._target, q);
        this.onChange();
        return this;
      }
      conjugate(q = this._target) {
        conjugate(this._target, q);
        this.onChange();
        return this;
      }
      copy(q) {
        copy3(this._target, q);
        this.onChange();
        return this;
      }
      normalize(q = this._target) {
        normalize3(this._target, q);
        this.onChange();
        return this;
      }
      multiply(qA, qB) {
        if (qB) {
          multiply2(this._target, qA, qB);
        } else {
          multiply2(this._target, this._target, qA);
        }
        this.onChange();
        return this;
      }
      dot(v) {
        return dot3(this._target, v);
      }
      fromMatrix3(matrix3) {
        fromMat3(this._target, matrix3);
        this.onChange();
        return this;
      }
      fromEuler(euler, isInternal) {
        fromEuler(this._target, euler, euler.order);
        if (!isInternal) this.onChange();
        return this;
      }
      fromAxisAngle(axis, a) {
        setAxisAngle(this._target, axis, a);
        this.onChange();
        return this;
      }
      slerp(q, t2) {
        slerp(this._target, this._target, q, t2);
        this.onChange();
        return this;
      }
      fromArray(a, o = 0) {
        this._target[0] = a[o];
        this._target[1] = a[o + 1];
        this._target[2] = a[o + 2];
        this._target[3] = a[o + 3];
        this.onChange();
        return this;
      }
      toArray(a = [], o = 0) {
        a[o] = this[0];
        a[o + 1] = this[1];
        a[o + 2] = this[2];
        a[o + 3] = this[3];
        return a;
      }
    };
  }
});

// node_modules/ogl/src/math/functions/Mat4Func.js
function copy4(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  out[4] = a[4];
  out[5] = a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  out[9] = a[9];
  out[10] = a[10];
  out[11] = a[11];
  out[12] = a[12];
  out[13] = a[13];
  out[14] = a[14];
  out[15] = a[15];
  return out;
}
function set4(out, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
  out[0] = m00;
  out[1] = m01;
  out[2] = m02;
  out[3] = m03;
  out[4] = m10;
  out[5] = m11;
  out[6] = m12;
  out[7] = m13;
  out[8] = m20;
  out[9] = m21;
  out[10] = m22;
  out[11] = m23;
  out[12] = m30;
  out[13] = m31;
  out[14] = m32;
  out[15] = m33;
  return out;
}
function identity2(out) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = 1;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 1;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function invert2(out, a) {
  let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
  let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
  let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
  let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
  let b00 = a00 * a11 - a01 * a10;
  let b01 = a00 * a12 - a02 * a10;
  let b02 = a00 * a13 - a03 * a10;
  let b03 = a01 * a12 - a02 * a11;
  let b04 = a01 * a13 - a03 * a11;
  let b05 = a02 * a13 - a03 * a12;
  let b06 = a20 * a31 - a21 * a30;
  let b07 = a20 * a32 - a22 * a30;
  let b08 = a20 * a33 - a23 * a30;
  let b09 = a21 * a32 - a22 * a31;
  let b10 = a21 * a33 - a23 * a31;
  let b11 = a22 * a33 - a23 * a32;
  let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  if (!det) {
    return null;
  }
  det = 1 / det;
  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
  out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
  out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
  out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
  out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
  out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
  out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
  out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
  out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
  out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
  out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
  out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
  out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
  out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
  out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
  out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
  return out;
}
function determinant(a) {
  let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
  let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
  let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
  let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
  let b00 = a00 * a11 - a01 * a10;
  let b01 = a00 * a12 - a02 * a10;
  let b02 = a00 * a13 - a03 * a10;
  let b03 = a01 * a12 - a02 * a11;
  let b04 = a01 * a13 - a03 * a11;
  let b05 = a02 * a13 - a03 * a12;
  let b06 = a20 * a31 - a21 * a30;
  let b07 = a20 * a32 - a22 * a30;
  let b08 = a20 * a33 - a23 * a30;
  let b09 = a21 * a32 - a22 * a31;
  let b10 = a21 * a33 - a23 * a31;
  let b11 = a22 * a33 - a23 * a32;
  return b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
}
function multiply3(out, a, b) {
  let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
  let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
  let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
  let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
  let b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
  out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[4];
  b1 = b[5];
  b2 = b[6];
  b3 = b[7];
  out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[8];
  b1 = b[9];
  b2 = b[10];
  b3 = b[11];
  out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[12];
  b1 = b[13];
  b2 = b[14];
  b3 = b[15];
  out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  return out;
}
function translate(out, a, v) {
  let x = v[0], y = v[1], z = v[2];
  let a00, a01, a02, a03;
  let a10, a11, a12, a13;
  let a20, a21, a22, a23;
  if (a === out) {
    out[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
    out[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
    out[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
    out[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
  } else {
    a00 = a[0];
    a01 = a[1];
    a02 = a[2];
    a03 = a[3];
    a10 = a[4];
    a11 = a[5];
    a12 = a[6];
    a13 = a[7];
    a20 = a[8];
    a21 = a[9];
    a22 = a[10];
    a23 = a[11];
    out[0] = a00;
    out[1] = a01;
    out[2] = a02;
    out[3] = a03;
    out[4] = a10;
    out[5] = a11;
    out[6] = a12;
    out[7] = a13;
    out[8] = a20;
    out[9] = a21;
    out[10] = a22;
    out[11] = a23;
    out[12] = a00 * x + a10 * y + a20 * z + a[12];
    out[13] = a01 * x + a11 * y + a21 * z + a[13];
    out[14] = a02 * x + a12 * y + a22 * z + a[14];
    out[15] = a03 * x + a13 * y + a23 * z + a[15];
  }
  return out;
}
function scale3(out, a, v) {
  let x = v[0], y = v[1], z = v[2];
  out[0] = a[0] * x;
  out[1] = a[1] * x;
  out[2] = a[2] * x;
  out[3] = a[3] * x;
  out[4] = a[4] * y;
  out[5] = a[5] * y;
  out[6] = a[6] * y;
  out[7] = a[7] * y;
  out[8] = a[8] * z;
  out[9] = a[9] * z;
  out[10] = a[10] * z;
  out[11] = a[11] * z;
  out[12] = a[12];
  out[13] = a[13];
  out[14] = a[14];
  out[15] = a[15];
  return out;
}
function rotate(out, a, rad, axis) {
  let x = axis[0], y = axis[1], z = axis[2];
  let len = Math.hypot(x, y, z);
  let s, c, t2;
  let a00, a01, a02, a03;
  let a10, a11, a12, a13;
  let a20, a21, a22, a23;
  let b00, b01, b02;
  let b10, b11, b12;
  let b20, b21, b22;
  if (Math.abs(len) < EPSILON) {
    return null;
  }
  len = 1 / len;
  x *= len;
  y *= len;
  z *= len;
  s = Math.sin(rad);
  c = Math.cos(rad);
  t2 = 1 - c;
  a00 = a[0];
  a01 = a[1];
  a02 = a[2];
  a03 = a[3];
  a10 = a[4];
  a11 = a[5];
  a12 = a[6];
  a13 = a[7];
  a20 = a[8];
  a21 = a[9];
  a22 = a[10];
  a23 = a[11];
  b00 = x * x * t2 + c;
  b01 = y * x * t2 + z * s;
  b02 = z * x * t2 - y * s;
  b10 = x * y * t2 - z * s;
  b11 = y * y * t2 + c;
  b12 = z * y * t2 + x * s;
  b20 = x * z * t2 + y * s;
  b21 = y * z * t2 - x * s;
  b22 = z * z * t2 + c;
  out[0] = a00 * b00 + a10 * b01 + a20 * b02;
  out[1] = a01 * b00 + a11 * b01 + a21 * b02;
  out[2] = a02 * b00 + a12 * b01 + a22 * b02;
  out[3] = a03 * b00 + a13 * b01 + a23 * b02;
  out[4] = a00 * b10 + a10 * b11 + a20 * b12;
  out[5] = a01 * b10 + a11 * b11 + a21 * b12;
  out[6] = a02 * b10 + a12 * b11 + a22 * b12;
  out[7] = a03 * b10 + a13 * b11 + a23 * b12;
  out[8] = a00 * b20 + a10 * b21 + a20 * b22;
  out[9] = a01 * b20 + a11 * b21 + a21 * b22;
  out[10] = a02 * b20 + a12 * b21 + a22 * b22;
  out[11] = a03 * b20 + a13 * b21 + a23 * b22;
  if (a !== out) {
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
  }
  return out;
}
function getTranslation(out, mat) {
  out[0] = mat[12];
  out[1] = mat[13];
  out[2] = mat[14];
  return out;
}
function getScaling(out, mat) {
  let m11 = mat[0];
  let m12 = mat[1];
  let m13 = mat[2];
  let m21 = mat[4];
  let m22 = mat[5];
  let m23 = mat[6];
  let m31 = mat[8];
  let m32 = mat[9];
  let m33 = mat[10];
  out[0] = Math.hypot(m11, m12, m13);
  out[1] = Math.hypot(m21, m22, m23);
  out[2] = Math.hypot(m31, m32, m33);
  return out;
}
function getMaxScaleOnAxis(mat) {
  let m11 = mat[0];
  let m12 = mat[1];
  let m13 = mat[2];
  let m21 = mat[4];
  let m22 = mat[5];
  let m23 = mat[6];
  let m31 = mat[8];
  let m32 = mat[9];
  let m33 = mat[10];
  const x = m11 * m11 + m12 * m12 + m13 * m13;
  const y = m21 * m21 + m22 * m22 + m23 * m23;
  const z = m31 * m31 + m32 * m32 + m33 * m33;
  return Math.sqrt(Math.max(x, y, z));
}
function decompose(srcMat, dstRotation, dstTranslation, dstScale) {
  let sx = length([srcMat[0], srcMat[1], srcMat[2]]);
  const sy = length([srcMat[4], srcMat[5], srcMat[6]]);
  const sz = length([srcMat[8], srcMat[9], srcMat[10]]);
  const det = determinant(srcMat);
  if (det < 0) sx = -sx;
  dstTranslation[0] = srcMat[12];
  dstTranslation[1] = srcMat[13];
  dstTranslation[2] = srcMat[14];
  const _m1 = srcMat.slice();
  const invSX = 1 / sx;
  const invSY = 1 / sy;
  const invSZ = 1 / sz;
  _m1[0] *= invSX;
  _m1[1] *= invSX;
  _m1[2] *= invSX;
  _m1[4] *= invSY;
  _m1[5] *= invSY;
  _m1[6] *= invSY;
  _m1[8] *= invSZ;
  _m1[9] *= invSZ;
  _m1[10] *= invSZ;
  getRotation(dstRotation, _m1);
  dstScale[0] = sx;
  dstScale[1] = sy;
  dstScale[2] = sz;
}
function compose(dstMat, srcRotation, srcTranslation, srcScale) {
  const te = dstMat;
  const x = srcRotation[0], y = srcRotation[1], z = srcRotation[2], w = srcRotation[3];
  const x2 = x + x, y2 = y + y, z2 = z + z;
  const xx = x * x2, xy = x * y2, xz = x * z2;
  const yy = y * y2, yz = y * z2, zz = z * z2;
  const wx = w * x2, wy = w * y2, wz = w * z2;
  const sx = srcScale[0], sy = srcScale[1], sz = srcScale[2];
  te[0] = (1 - (yy + zz)) * sx;
  te[1] = (xy + wz) * sx;
  te[2] = (xz - wy) * sx;
  te[3] = 0;
  te[4] = (xy - wz) * sy;
  te[5] = (1 - (xx + zz)) * sy;
  te[6] = (yz + wx) * sy;
  te[7] = 0;
  te[8] = (xz + wy) * sz;
  te[9] = (yz - wx) * sz;
  te[10] = (1 - (xx + yy)) * sz;
  te[11] = 0;
  te[12] = srcTranslation[0];
  te[13] = srcTranslation[1];
  te[14] = srcTranslation[2];
  te[15] = 1;
  return te;
}
function fromQuat(out, q) {
  let x = q[0], y = q[1], z = q[2], w = q[3];
  let x2 = x + x;
  let y2 = y + y;
  let z2 = z + z;
  let xx = x * x2;
  let yx = y * x2;
  let yy = y * y2;
  let zx = z * x2;
  let zy = z * y2;
  let zz = z * z2;
  let wx = w * x2;
  let wy = w * y2;
  let wz = w * z2;
  out[0] = 1 - yy - zz;
  out[1] = yx + wz;
  out[2] = zx - wy;
  out[3] = 0;
  out[4] = yx - wz;
  out[5] = 1 - xx - zz;
  out[6] = zy + wx;
  out[7] = 0;
  out[8] = zx + wy;
  out[9] = zy - wx;
  out[10] = 1 - xx - yy;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function perspective(out, fovy, aspect, near, far) {
  let f = 1 / Math.tan(fovy / 2);
  let nf = 1 / (near - far);
  out[0] = f / aspect;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = f;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = 2 * far * near * nf;
  out[15] = 0;
  return out;
}
function ortho(out, left, right, bottom, top, near, far) {
  let lr = 1 / (left - right);
  let bt = 1 / (bottom - top);
  let nf = 1 / (near - far);
  out[0] = -2 * lr;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = -2 * bt;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 2 * nf;
  out[11] = 0;
  out[12] = (left + right) * lr;
  out[13] = (top + bottom) * bt;
  out[14] = (far + near) * nf;
  out[15] = 1;
  return out;
}
function targetTo(out, eye, target, up) {
  let eyex = eye[0], eyey = eye[1], eyez = eye[2], upx = up[0], upy = up[1], upz = up[2];
  let z0 = eyex - target[0], z1 = eyey - target[1], z2 = eyez - target[2];
  let len = z0 * z0 + z1 * z1 + z2 * z2;
  if (len === 0) {
    z2 = 1;
  } else {
    len = 1 / Math.sqrt(len);
    z0 *= len;
    z1 *= len;
    z2 *= len;
  }
  let x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
  len = x0 * x0 + x1 * x1 + x2 * x2;
  if (len === 0) {
    if (upz) {
      upx += 1e-6;
    } else if (upy) {
      upz += 1e-6;
    } else {
      upy += 1e-6;
    }
    x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
    len = x0 * x0 + x1 * x1 + x2 * x2;
  }
  len = 1 / Math.sqrt(len);
  x0 *= len;
  x1 *= len;
  x2 *= len;
  out[0] = x0;
  out[1] = x1;
  out[2] = x2;
  out[3] = 0;
  out[4] = z1 * x2 - z2 * x1;
  out[5] = z2 * x0 - z0 * x2;
  out[6] = z0 * x1 - z1 * x0;
  out[7] = 0;
  out[8] = z0;
  out[9] = z1;
  out[10] = z2;
  out[11] = 0;
  out[12] = eyex;
  out[13] = eyey;
  out[14] = eyez;
  out[15] = 1;
  return out;
}
function add3(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  out[2] = a[2] + b[2];
  out[3] = a[3] + b[3];
  out[4] = a[4] + b[4];
  out[5] = a[5] + b[5];
  out[6] = a[6] + b[6];
  out[7] = a[7] + b[7];
  out[8] = a[8] + b[8];
  out[9] = a[9] + b[9];
  out[10] = a[10] + b[10];
  out[11] = a[11] + b[11];
  out[12] = a[12] + b[12];
  out[13] = a[13] + b[13];
  out[14] = a[14] + b[14];
  out[15] = a[15] + b[15];
  return out;
}
function subtract2(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  out[2] = a[2] - b[2];
  out[3] = a[3] - b[3];
  out[4] = a[4] - b[4];
  out[5] = a[5] - b[5];
  out[6] = a[6] - b[6];
  out[7] = a[7] - b[7];
  out[8] = a[8] - b[8];
  out[9] = a[9] - b[9];
  out[10] = a[10] - b[10];
  out[11] = a[11] - b[11];
  out[12] = a[12] - b[12];
  out[13] = a[13] - b[13];
  out[14] = a[14] - b[14];
  out[15] = a[15] - b[15];
  return out;
}
function multiplyScalar(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  out[2] = a[2] * b;
  out[3] = a[3] * b;
  out[4] = a[4] * b;
  out[5] = a[5] * b;
  out[6] = a[6] * b;
  out[7] = a[7] * b;
  out[8] = a[8] * b;
  out[9] = a[9] * b;
  out[10] = a[10] * b;
  out[11] = a[11] * b;
  out[12] = a[12] * b;
  out[13] = a[13] * b;
  out[14] = a[14] * b;
  out[15] = a[15] * b;
  return out;
}
var EPSILON, getRotation;
var init_Mat4Func = __esm({
  "node_modules/ogl/src/math/functions/Mat4Func.js"() {
    init_Vec3Func();
    EPSILON = 1e-6;
    getRotation = /* @__PURE__ */ (function() {
      const temp = [1, 1, 1];
      return function(out, mat) {
        let scaling = temp;
        getScaling(scaling, mat);
        let is1 = 1 / scaling[0];
        let is2 = 1 / scaling[1];
        let is3 = 1 / scaling[2];
        let sm11 = mat[0] * is1;
        let sm12 = mat[1] * is2;
        let sm13 = mat[2] * is3;
        let sm21 = mat[4] * is1;
        let sm22 = mat[5] * is2;
        let sm23 = mat[6] * is3;
        let sm31 = mat[8] * is1;
        let sm32 = mat[9] * is2;
        let sm33 = mat[10] * is3;
        let trace = sm11 + sm22 + sm33;
        let S = 0;
        if (trace > 0) {
          S = Math.sqrt(trace + 1) * 2;
          out[3] = 0.25 * S;
          out[0] = (sm23 - sm32) / S;
          out[1] = (sm31 - sm13) / S;
          out[2] = (sm12 - sm21) / S;
        } else if (sm11 > sm22 && sm11 > sm33) {
          S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
          out[3] = (sm23 - sm32) / S;
          out[0] = 0.25 * S;
          out[1] = (sm12 + sm21) / S;
          out[2] = (sm31 + sm13) / S;
        } else if (sm22 > sm33) {
          S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
          out[3] = (sm31 - sm13) / S;
          out[0] = (sm12 + sm21) / S;
          out[1] = 0.25 * S;
          out[2] = (sm23 + sm32) / S;
        } else {
          S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
          out[3] = (sm12 - sm21) / S;
          out[0] = (sm31 + sm13) / S;
          out[1] = (sm23 + sm32) / S;
          out[2] = 0.25 * S;
        }
        return out;
      };
    })();
  }
});

// node_modules/ogl/src/math/Mat4.js
var Mat4;
var init_Mat4 = __esm({
  "node_modules/ogl/src/math/Mat4.js"() {
    init_Mat4Func();
    Mat4 = class extends Array {
      constructor(m00 = 1, m01 = 0, m02 = 0, m03 = 0, m10 = 0, m11 = 1, m12 = 0, m13 = 0, m20 = 0, m21 = 0, m22 = 1, m23 = 0, m30 = 0, m31 = 0, m32 = 0, m33 = 1) {
        super(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33);
        return this;
      }
      get x() {
        return this[12];
      }
      get y() {
        return this[13];
      }
      get z() {
        return this[14];
      }
      get w() {
        return this[15];
      }
      set x(v) {
        this[12] = v;
      }
      set y(v) {
        this[13] = v;
      }
      set z(v) {
        this[14] = v;
      }
      set w(v) {
        this[15] = v;
      }
      set(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
        if (m00.length) return this.copy(m00);
        set4(this, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33);
        return this;
      }
      translate(v, m = this) {
        translate(this, m, v);
        return this;
      }
      rotate(v, axis, m = this) {
        rotate(this, m, v, axis);
        return this;
      }
      scale(v, m = this) {
        scale3(this, m, typeof v === "number" ? [v, v, v] : v);
        return this;
      }
      add(ma, mb) {
        if (mb) add3(this, ma, mb);
        else add3(this, this, ma);
        return this;
      }
      sub(ma, mb) {
        if (mb) subtract2(this, ma, mb);
        else subtract2(this, this, ma);
        return this;
      }
      multiply(ma, mb) {
        if (!ma.length) {
          multiplyScalar(this, this, ma);
        } else if (mb) {
          multiply3(this, ma, mb);
        } else {
          multiply3(this, this, ma);
        }
        return this;
      }
      identity() {
        identity2(this);
        return this;
      }
      copy(m) {
        copy4(this, m);
        return this;
      }
      fromPerspective({ fov, aspect, near, far } = {}) {
        perspective(this, fov, aspect, near, far);
        return this;
      }
      fromOrthogonal({ left, right, bottom, top, near, far }) {
        ortho(this, left, right, bottom, top, near, far);
        return this;
      }
      fromQuaternion(q) {
        fromQuat(this, q);
        return this;
      }
      setPosition(v) {
        this.x = v[0];
        this.y = v[1];
        this.z = v[2];
        return this;
      }
      inverse(m = this) {
        invert2(this, m);
        return this;
      }
      compose(q, pos, scale5) {
        compose(this, q, pos, scale5);
        return this;
      }
      decompose(q, pos, scale5) {
        decompose(this, q, pos, scale5);
        return this;
      }
      getRotation(q) {
        getRotation(q, this);
        return this;
      }
      getTranslation(pos) {
        getTranslation(pos, this);
        return this;
      }
      getScaling(scale5) {
        getScaling(scale5, this);
        return this;
      }
      getMaxScaleOnAxis() {
        return getMaxScaleOnAxis(this);
      }
      lookAt(eye, target, up) {
        targetTo(this, eye, target, up);
        return this;
      }
      determinant() {
        return determinant(this);
      }
      fromArray(a, o = 0) {
        this[0] = a[o];
        this[1] = a[o + 1];
        this[2] = a[o + 2];
        this[3] = a[o + 3];
        this[4] = a[o + 4];
        this[5] = a[o + 5];
        this[6] = a[o + 6];
        this[7] = a[o + 7];
        this[8] = a[o + 8];
        this[9] = a[o + 9];
        this[10] = a[o + 10];
        this[11] = a[o + 11];
        this[12] = a[o + 12];
        this[13] = a[o + 13];
        this[14] = a[o + 14];
        this[15] = a[o + 15];
        return this;
      }
      toArray(a = [], o = 0) {
        a[o] = this[0];
        a[o + 1] = this[1];
        a[o + 2] = this[2];
        a[o + 3] = this[3];
        a[o + 4] = this[4];
        a[o + 5] = this[5];
        a[o + 6] = this[6];
        a[o + 7] = this[7];
        a[o + 8] = this[8];
        a[o + 9] = this[9];
        a[o + 10] = this[10];
        a[o + 11] = this[11];
        a[o + 12] = this[12];
        a[o + 13] = this[13];
        a[o + 14] = this[14];
        a[o + 15] = this[15];
        return a;
      }
    };
  }
});

// node_modules/ogl/src/math/functions/EulerFunc.js
function fromRotationMatrix(out, m, order = "YXZ") {
  if (order === "XYZ") {
    out[1] = Math.asin(Math.min(Math.max(m[8], -1), 1));
    if (Math.abs(m[8]) < 0.99999) {
      out[0] = Math.atan2(-m[9], m[10]);
      out[2] = Math.atan2(-m[4], m[0]);
    } else {
      out[0] = Math.atan2(m[6], m[5]);
      out[2] = 0;
    }
  } else if (order === "YXZ") {
    out[0] = Math.asin(-Math.min(Math.max(m[9], -1), 1));
    if (Math.abs(m[9]) < 0.99999) {
      out[1] = Math.atan2(m[8], m[10]);
      out[2] = Math.atan2(m[1], m[5]);
    } else {
      out[1] = Math.atan2(-m[2], m[0]);
      out[2] = 0;
    }
  } else if (order === "ZXY") {
    out[0] = Math.asin(Math.min(Math.max(m[6], -1), 1));
    if (Math.abs(m[6]) < 0.99999) {
      out[1] = Math.atan2(-m[2], m[10]);
      out[2] = Math.atan2(-m[4], m[5]);
    } else {
      out[1] = 0;
      out[2] = Math.atan2(m[1], m[0]);
    }
  } else if (order === "ZYX") {
    out[1] = Math.asin(-Math.min(Math.max(m[2], -1), 1));
    if (Math.abs(m[2]) < 0.99999) {
      out[0] = Math.atan2(m[6], m[10]);
      out[2] = Math.atan2(m[1], m[0]);
    } else {
      out[0] = 0;
      out[2] = Math.atan2(-m[4], m[5]);
    }
  } else if (order === "YZX") {
    out[2] = Math.asin(Math.min(Math.max(m[1], -1), 1));
    if (Math.abs(m[1]) < 0.99999) {
      out[0] = Math.atan2(-m[9], m[5]);
      out[1] = Math.atan2(-m[2], m[0]);
    } else {
      out[0] = 0;
      out[1] = Math.atan2(m[8], m[10]);
    }
  } else if (order === "XZY") {
    out[2] = Math.asin(-Math.min(Math.max(m[4], -1), 1));
    if (Math.abs(m[4]) < 0.99999) {
      out[0] = Math.atan2(m[6], m[5]);
      out[1] = Math.atan2(m[8], m[0]);
    } else {
      out[0] = Math.atan2(-m[9], m[10]);
      out[1] = 0;
    }
  }
  return out;
}
var init_EulerFunc = __esm({
  "node_modules/ogl/src/math/functions/EulerFunc.js"() {
  }
});

// node_modules/ogl/src/math/Euler.js
var tmpMat4, Euler;
var init_Euler = __esm({
  "node_modules/ogl/src/math/Euler.js"() {
    init_EulerFunc();
    init_Mat4();
    tmpMat4 = /* @__PURE__ */ new Mat4();
    Euler = class extends Array {
      constructor(x = 0, y = x, z = x, order = "YXZ") {
        super(x, y, z);
        this.order = order;
        this.onChange = () => {
        };
        this._target = this;
        const triggerProps = ["0", "1", "2"];
        return new Proxy(this, {
          set(target, property) {
            const success = Reflect.set(...arguments);
            if (success && triggerProps.includes(property)) target.onChange();
            return success;
          }
        });
      }
      get x() {
        return this[0];
      }
      get y() {
        return this[1];
      }
      get z() {
        return this[2];
      }
      set x(v) {
        this._target[0] = v;
        this.onChange();
      }
      set y(v) {
        this._target[1] = v;
        this.onChange();
      }
      set z(v) {
        this._target[2] = v;
        this.onChange();
      }
      set(x, y = x, z = x) {
        if (x.length) return this.copy(x);
        this._target[0] = x;
        this._target[1] = y;
        this._target[2] = z;
        this.onChange();
        return this;
      }
      copy(v) {
        this._target[0] = v[0];
        this._target[1] = v[1];
        this._target[2] = v[2];
        this.onChange();
        return this;
      }
      reorder(order) {
        this._target.order = order;
        this.onChange();
        return this;
      }
      fromRotationMatrix(m, order = this.order) {
        fromRotationMatrix(this._target, m, order);
        this.onChange();
        return this;
      }
      fromQuaternion(q, order = this.order, isInternal) {
        tmpMat4.fromQuaternion(q);
        this._target.fromRotationMatrix(tmpMat4, order);
        if (!isInternal) this.onChange();
        return this;
      }
      fromArray(a, o = 0) {
        this._target[0] = a[o];
        this._target[1] = a[o + 1];
        this._target[2] = a[o + 2];
        return this;
      }
      toArray(a = [], o = 0) {
        a[o] = this[0];
        a[o + 1] = this[1];
        a[o + 2] = this[2];
        return a;
      }
    };
  }
});

// node_modules/ogl/src/core/Transform.js
var Transform;
var init_Transform = __esm({
  "node_modules/ogl/src/core/Transform.js"() {
    init_Vec3();
    init_Quat();
    init_Mat4();
    init_Euler();
    Transform = class {
      constructor() {
        this.parent = null;
        this.children = [];
        this.visible = true;
        this.matrix = new Mat4();
        this.worldMatrix = new Mat4();
        this.matrixAutoUpdate = true;
        this.worldMatrixNeedsUpdate = false;
        this.position = new Vec3();
        this.quaternion = new Quat();
        this.scale = new Vec3(1);
        this.rotation = new Euler();
        this.up = new Vec3(0, 1, 0);
        this.rotation._target.onChange = () => this.quaternion.fromEuler(this.rotation, true);
        this.quaternion._target.onChange = () => this.rotation.fromQuaternion(this.quaternion, void 0, true);
      }
      setParent(parent, notifyParent = true) {
        if (this.parent && parent !== this.parent) this.parent.removeChild(this, false);
        this.parent = parent;
        if (notifyParent && parent) parent.addChild(this, false);
      }
      addChild(child, notifyChild = true) {
        if (!~this.children.indexOf(child)) this.children.push(child);
        if (notifyChild) child.setParent(this, false);
      }
      removeChild(child, notifyChild = true) {
        if (!!~this.children.indexOf(child)) this.children.splice(this.children.indexOf(child), 1);
        if (notifyChild) child.setParent(null, false);
      }
      updateMatrixWorld(force) {
        if (this.matrixAutoUpdate) this.updateMatrix();
        if (this.worldMatrixNeedsUpdate || force) {
          if (this.parent === null) this.worldMatrix.copy(this.matrix);
          else this.worldMatrix.multiply(this.parent.worldMatrix, this.matrix);
          this.worldMatrixNeedsUpdate = false;
          force = true;
        }
        for (let i = 0, l = this.children.length; i < l; i++) {
          this.children[i].updateMatrixWorld(force);
        }
      }
      updateMatrix() {
        this.matrix.compose(this.quaternion, this.position, this.scale);
        this.worldMatrixNeedsUpdate = true;
      }
      traverse(callback) {
        if (callback(this)) return;
        for (let i = 0, l = this.children.length; i < l; i++) {
          this.children[i].traverse(callback);
        }
      }
      decompose() {
        this.matrix.decompose(this.quaternion._target, this.position, this.scale);
        this.rotation.fromQuaternion(this.quaternion);
      }
      lookAt(target, invert4 = false) {
        if (invert4) this.matrix.lookAt(this.position, target, this.up);
        else this.matrix.lookAt(target, this.position, this.up);
        this.matrix.getRotation(this.quaternion._target);
        this.rotation.fromQuaternion(this.quaternion);
      }
    };
  }
});

// node_modules/ogl/src/math/functions/Mat3Func.js
function fromMat4(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[4];
  out[4] = a[5];
  out[5] = a[6];
  out[6] = a[8];
  out[7] = a[9];
  out[8] = a[10];
  return out;
}
function fromQuat2(out, q) {
  let x = q[0], y = q[1], z = q[2], w = q[3];
  let x2 = x + x;
  let y2 = y + y;
  let z2 = z + z;
  let xx = x * x2;
  let yx = y * x2;
  let yy = y * y2;
  let zx = z * x2;
  let zy = z * y2;
  let zz = z * z2;
  let wx = w * x2;
  let wy = w * y2;
  let wz = w * z2;
  out[0] = 1 - yy - zz;
  out[3] = yx - wz;
  out[6] = zx + wy;
  out[1] = yx + wz;
  out[4] = 1 - xx - zz;
  out[7] = zy - wx;
  out[2] = zx - wy;
  out[5] = zy + wx;
  out[8] = 1 - xx - yy;
  return out;
}
function copy5(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  out[4] = a[4];
  out[5] = a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  return out;
}
function set5(out, m00, m01, m02, m10, m11, m12, m20, m21, m22) {
  out[0] = m00;
  out[1] = m01;
  out[2] = m02;
  out[3] = m10;
  out[4] = m11;
  out[5] = m12;
  out[6] = m20;
  out[7] = m21;
  out[8] = m22;
  return out;
}
function identity3(out) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 1;
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 1;
  return out;
}
function invert3(out, a) {
  let a00 = a[0], a01 = a[1], a02 = a[2];
  let a10 = a[3], a11 = a[4], a12 = a[5];
  let a20 = a[6], a21 = a[7], a22 = a[8];
  let b01 = a22 * a11 - a12 * a21;
  let b11 = -a22 * a10 + a12 * a20;
  let b21 = a21 * a10 - a11 * a20;
  let det = a00 * b01 + a01 * b11 + a02 * b21;
  if (!det) {
    return null;
  }
  det = 1 / det;
  out[0] = b01 * det;
  out[1] = (-a22 * a01 + a02 * a21) * det;
  out[2] = (a12 * a01 - a02 * a11) * det;
  out[3] = b11 * det;
  out[4] = (a22 * a00 - a02 * a20) * det;
  out[5] = (-a12 * a00 + a02 * a10) * det;
  out[6] = b21 * det;
  out[7] = (-a21 * a00 + a01 * a20) * det;
  out[8] = (a11 * a00 - a01 * a10) * det;
  return out;
}
function multiply4(out, a, b) {
  let a00 = a[0], a01 = a[1], a02 = a[2];
  let a10 = a[3], a11 = a[4], a12 = a[5];
  let a20 = a[6], a21 = a[7], a22 = a[8];
  let b00 = b[0], b01 = b[1], b02 = b[2];
  let b10 = b[3], b11 = b[4], b12 = b[5];
  let b20 = b[6], b21 = b[7], b22 = b[8];
  out[0] = b00 * a00 + b01 * a10 + b02 * a20;
  out[1] = b00 * a01 + b01 * a11 + b02 * a21;
  out[2] = b00 * a02 + b01 * a12 + b02 * a22;
  out[3] = b10 * a00 + b11 * a10 + b12 * a20;
  out[4] = b10 * a01 + b11 * a11 + b12 * a21;
  out[5] = b10 * a02 + b11 * a12 + b12 * a22;
  out[6] = b20 * a00 + b21 * a10 + b22 * a20;
  out[7] = b20 * a01 + b21 * a11 + b22 * a21;
  out[8] = b20 * a02 + b21 * a12 + b22 * a22;
  return out;
}
function translate2(out, a, v) {
  let a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], x = v[0], y = v[1];
  out[0] = a00;
  out[1] = a01;
  out[2] = a02;
  out[3] = a10;
  out[4] = a11;
  out[5] = a12;
  out[6] = x * a00 + y * a10 + a20;
  out[7] = x * a01 + y * a11 + a21;
  out[8] = x * a02 + y * a12 + a22;
  return out;
}
function rotate2(out, a, rad) {
  let a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], s = Math.sin(rad), c = Math.cos(rad);
  out[0] = c * a00 + s * a10;
  out[1] = c * a01 + s * a11;
  out[2] = c * a02 + s * a12;
  out[3] = c * a10 - s * a00;
  out[4] = c * a11 - s * a01;
  out[5] = c * a12 - s * a02;
  out[6] = a20;
  out[7] = a21;
  out[8] = a22;
  return out;
}
function scale4(out, a, v) {
  let x = v[0], y = v[1];
  out[0] = x * a[0];
  out[1] = x * a[1];
  out[2] = x * a[2];
  out[3] = y * a[3];
  out[4] = y * a[4];
  out[5] = y * a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  return out;
}
function normalFromMat4(out, a) {
  let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
  let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
  let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
  let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
  let b00 = a00 * a11 - a01 * a10;
  let b01 = a00 * a12 - a02 * a10;
  let b02 = a00 * a13 - a03 * a10;
  let b03 = a01 * a12 - a02 * a11;
  let b04 = a01 * a13 - a03 * a11;
  let b05 = a02 * a13 - a03 * a12;
  let b06 = a20 * a31 - a21 * a30;
  let b07 = a20 * a32 - a22 * a30;
  let b08 = a20 * a33 - a23 * a30;
  let b09 = a21 * a32 - a22 * a31;
  let b10 = a21 * a33 - a23 * a31;
  let b11 = a22 * a33 - a23 * a32;
  let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  if (!det) {
    return null;
  }
  det = 1 / det;
  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
  out[1] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
  out[2] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
  out[3] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
  out[4] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
  out[5] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
  out[6] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
  out[7] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
  out[8] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
  return out;
}
var init_Mat3Func = __esm({
  "node_modules/ogl/src/math/functions/Mat3Func.js"() {
  }
});

// node_modules/ogl/src/math/Mat3.js
var Mat3;
var init_Mat3 = __esm({
  "node_modules/ogl/src/math/Mat3.js"() {
    init_Mat3Func();
    Mat3 = class extends Array {
      constructor(m00 = 1, m01 = 0, m02 = 0, m10 = 0, m11 = 1, m12 = 0, m20 = 0, m21 = 0, m22 = 1) {
        super(m00, m01, m02, m10, m11, m12, m20, m21, m22);
        return this;
      }
      set(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
        if (m00.length) return this.copy(m00);
        set5(this, m00, m01, m02, m10, m11, m12, m20, m21, m22);
        return this;
      }
      translate(v, m = this) {
        translate2(this, m, v);
        return this;
      }
      rotate(v, m = this) {
        rotate2(this, m, v);
        return this;
      }
      scale(v, m = this) {
        scale4(this, m, v);
        return this;
      }
      multiply(ma, mb) {
        if (mb) {
          multiply4(this, ma, mb);
        } else {
          multiply4(this, this, ma);
        }
        return this;
      }
      identity() {
        identity3(this);
        return this;
      }
      copy(m) {
        copy5(this, m);
        return this;
      }
      fromMatrix4(m) {
        fromMat4(this, m);
        return this;
      }
      fromQuaternion(q) {
        fromQuat2(this, q);
        return this;
      }
      fromBasis(vec3a, vec3b, vec3c) {
        this.set(vec3a[0], vec3a[1], vec3a[2], vec3b[0], vec3b[1], vec3b[2], vec3c[0], vec3c[1], vec3c[2]);
        return this;
      }
      inverse(m = this) {
        invert3(this, m);
        return this;
      }
      getNormalMatrix(m) {
        normalFromMat4(this, m);
        return this;
      }
    };
  }
});

// node_modules/ogl/src/core/Mesh.js
var ID4, Mesh;
var init_Mesh = __esm({
  "node_modules/ogl/src/core/Mesh.js"() {
    init_Transform();
    init_Mat3();
    init_Mat4();
    ID4 = 0;
    Mesh = class extends Transform {
      constructor(gl, { geometry, program, mode = gl.TRIANGLES, frustumCulled = true, renderOrder = 0 } = {}) {
        super();
        if (!gl.canvas) console.error("gl not passed as first argument to Mesh");
        this.gl = gl;
        this.id = ID4++;
        this.geometry = geometry;
        this.program = program;
        this.mode = mode;
        this.frustumCulled = frustumCulled;
        this.renderOrder = renderOrder;
        this.modelViewMatrix = new Mat4();
        this.normalMatrix = new Mat3();
        this.beforeRenderCallbacks = [];
        this.afterRenderCallbacks = [];
      }
      onBeforeRender(f) {
        this.beforeRenderCallbacks.push(f);
        return this;
      }
      onAfterRender(f) {
        this.afterRenderCallbacks.push(f);
        return this;
      }
      draw({ camera } = {}) {
        if (camera) {
          if (!this.program.uniforms.modelMatrix) {
            Object.assign(this.program.uniforms, {
              modelMatrix: { value: null },
              viewMatrix: { value: null },
              modelViewMatrix: { value: null },
              normalMatrix: { value: null },
              projectionMatrix: { value: null },
              cameraPosition: { value: null }
            });
          }
          this.program.uniforms.projectionMatrix.value = camera.projectionMatrix;
          this.program.uniforms.cameraPosition.value = camera.worldPosition;
          this.program.uniforms.viewMatrix.value = camera.viewMatrix;
          this.modelViewMatrix.multiply(camera.viewMatrix, this.worldMatrix);
          this.normalMatrix.getNormalMatrix(this.modelViewMatrix);
          this.program.uniforms.modelMatrix.value = this.worldMatrix;
          this.program.uniforms.modelViewMatrix.value = this.modelViewMatrix;
          this.program.uniforms.normalMatrix.value = this.normalMatrix;
        }
        this.beforeRenderCallbacks.forEach((f) => f && f({ mesh: this, camera }));
        let flipFaces = this.program.cullFace && this.worldMatrix.determinant() < 0;
        this.program.use({ flipFaces });
        this.geometry.draw({ mode: this.mode, program: this.program });
        this.afterRenderCallbacks.forEach((f) => f && f({ mesh: this, camera }));
      }
    };
  }
});

// node_modules/ogl/src/core/Texture.js
function isPowerOf2(value) {
  return (value & value - 1) === 0;
}
var emptyPixel, ID5, Texture;
var init_Texture = __esm({
  "node_modules/ogl/src/core/Texture.js"() {
    emptyPixel = new Uint8Array(4);
    ID5 = 1;
    Texture = class {
      constructor(gl, {
        image,
        target = gl.TEXTURE_2D,
        type = gl.UNSIGNED_BYTE,
        format = gl.RGBA,
        internalFormat = format,
        wrapS = gl.CLAMP_TO_EDGE,
        wrapT = gl.CLAMP_TO_EDGE,
        wrapR = gl.CLAMP_TO_EDGE,
        generateMipmaps = target === (gl.TEXTURE_2D || gl.TEXTURE_CUBE_MAP),
        minFilter = generateMipmaps ? gl.NEAREST_MIPMAP_LINEAR : gl.LINEAR,
        magFilter = gl.LINEAR,
        premultiplyAlpha = false,
        unpackAlignment = 4,
        flipY = target == (gl.TEXTURE_2D || gl.TEXTURE_3D) ? true : false,
        anisotropy = 0,
        level = 0,
        width,
        // used for RenderTargets or Data Textures
        height = width,
        length: length3 = 1
      } = {}) {
        this.gl = gl;
        this.id = ID5++;
        this.image = image;
        this.target = target;
        this.type = type;
        this.format = format;
        this.internalFormat = internalFormat;
        this.minFilter = minFilter;
        this.magFilter = magFilter;
        this.wrapS = wrapS;
        this.wrapT = wrapT;
        this.wrapR = wrapR;
        this.generateMipmaps = generateMipmaps;
        this.premultiplyAlpha = premultiplyAlpha;
        this.unpackAlignment = unpackAlignment;
        this.flipY = flipY;
        this.anisotropy = Math.min(anisotropy, this.gl.renderer.parameters.maxAnisotropy);
        this.level = level;
        this.width = width;
        this.height = height;
        this.length = length3;
        this.texture = this.gl.createTexture();
        this.store = {
          image: null
        };
        this.glState = this.gl.renderer.state;
        this.state = {};
        this.state.minFilter = this.gl.NEAREST_MIPMAP_LINEAR;
        this.state.magFilter = this.gl.LINEAR;
        this.state.wrapS = this.gl.REPEAT;
        this.state.wrapT = this.gl.REPEAT;
        this.state.anisotropy = 0;
      }
      bind() {
        if (this.glState.textureUnits[this.glState.activeTextureUnit] === this.id) return;
        this.gl.bindTexture(this.target, this.texture);
        this.glState.textureUnits[this.glState.activeTextureUnit] = this.id;
      }
      update(textureUnit = 0) {
        const needsUpdate = !(this.image === this.store.image && !this.needsUpdate);
        if (needsUpdate || this.glState.textureUnits[textureUnit] !== this.id) {
          this.gl.renderer.activeTexture(textureUnit);
          this.bind();
        }
        if (!needsUpdate) return;
        this.needsUpdate = false;
        if (this.flipY !== this.glState.flipY) {
          this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, this.flipY);
          this.glState.flipY = this.flipY;
        }
        if (this.premultiplyAlpha !== this.glState.premultiplyAlpha) {
          this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this.premultiplyAlpha);
          this.glState.premultiplyAlpha = this.premultiplyAlpha;
        }
        if (this.unpackAlignment !== this.glState.unpackAlignment) {
          this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT, this.unpackAlignment);
          this.glState.unpackAlignment = this.unpackAlignment;
        }
        if (this.minFilter !== this.state.minFilter) {
          this.gl.texParameteri(this.target, this.gl.TEXTURE_MIN_FILTER, this.minFilter);
          this.state.minFilter = this.minFilter;
        }
        if (this.magFilter !== this.state.magFilter) {
          this.gl.texParameteri(this.target, this.gl.TEXTURE_MAG_FILTER, this.magFilter);
          this.state.magFilter = this.magFilter;
        }
        if (this.wrapS !== this.state.wrapS) {
          this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_S, this.wrapS);
          this.state.wrapS = this.wrapS;
        }
        if (this.wrapT !== this.state.wrapT) {
          this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_T, this.wrapT);
          this.state.wrapT = this.wrapT;
        }
        if (this.wrapR !== this.state.wrapR) {
          this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_R, this.wrapR);
          this.state.wrapR = this.wrapR;
        }
        if (this.anisotropy && this.anisotropy !== this.state.anisotropy) {
          this.gl.texParameterf(this.target, this.gl.renderer.getExtension("EXT_texture_filter_anisotropic").TEXTURE_MAX_ANISOTROPY_EXT, this.anisotropy);
          this.state.anisotropy = this.anisotropy;
        }
        if (this.image) {
          if (this.image.width) {
            this.width = this.image.width;
            this.height = this.image.height;
          }
          if (this.target === this.gl.TEXTURE_CUBE_MAP) {
            for (let i = 0; i < 6; i++) {
              this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, this.level, this.internalFormat, this.format, this.type, this.image[i]);
            }
          } else if (ArrayBuffer.isView(this.image)) {
            if (this.target === this.gl.TEXTURE_2D) {
              this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, this.image);
            } else if (this.target === this.gl.TEXTURE_2D_ARRAY || this.target === this.gl.TEXTURE_3D) {
              this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, this.image);
            }
          } else if (this.image.isCompressedTexture) {
            for (let level = 0; level < this.image.length; level++) {
              this.gl.compressedTexImage2D(this.target, level, this.internalFormat, this.image[level].width, this.image[level].height, 0, this.image[level].data);
            }
          } else {
            if (this.target === this.gl.TEXTURE_2D) {
              this.gl.texImage2D(this.target, this.level, this.internalFormat, this.format, this.type, this.image);
            } else {
              this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, this.image);
            }
          }
          if (this.generateMipmaps) {
            if (!this.gl.renderer.isWebgl2 && (!isPowerOf2(this.image.width) || !isPowerOf2(this.image.height))) {
              this.generateMipmaps = false;
              this.wrapS = this.wrapT = this.gl.CLAMP_TO_EDGE;
              this.minFilter = this.gl.LINEAR;
            } else {
              this.gl.generateMipmap(this.target);
            }
          }
          this.onUpdate && this.onUpdate();
        } else {
          if (this.target === this.gl.TEXTURE_CUBE_MAP) {
            for (let i = 0; i < 6; i++) {
              this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, emptyPixel);
            }
          } else if (this.width) {
            if (this.target === this.gl.TEXTURE_2D) {
              this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, null);
            } else {
              this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, null);
            }
          } else {
            this.gl.texImage2D(this.target, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, emptyPixel);
          }
        }
        this.store.image = this.image;
      }
    };
  }
});

// node_modules/ogl/src/index.js
var init_src = __esm({
  "node_modules/ogl/src/index.js"() {
    init_Geometry();
    init_Program();
    init_Renderer();
    init_Mesh();
    init_Texture();
  }
});

// src/elastic-mesh.js
var elastic_mesh_exports = {};
__export(elastic_mesh_exports, {
  createElasticMesh: () => createElasticMesh
});
async function createElasticMesh(container, image, config = {}) {
  if (!container || !image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {
  };
  if (!container.isConnected) return () => {
  };
  const options = {
    stiffness: 0.05,
    damping: 0.2,
    grabRadius: 0.6,
    pull: 0.4,
    wobble: 5,
    tilt: 5,
    shading: 0.72,
    resolution: 25,
    borderRadius: 30,
    ...config
  };
  const renderer = new Renderer({ alpha: true, antialias: true, dpr: Math.min(window.devicePixelRatio || 1, 2) });
  const gl = renderer.gl;
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const N = Math.max(6, Math.min(40, Math.round(options.resolution)));
  const nodeCount = N * N;
  const aGrid = new Float32Array(nodeCount * 2);
  const uv = new Float32Array(nodeCount * 2);
  const aOffset = new Float32Array(nodeCount * 3);
  const aNormal = new Float32Array(nodeCount * 3);
  for (let j = 0; j < N; j += 1) {
    for (let i = 0; i < N; i += 1) {
      const idx = j * N + i;
      const u = i / (N - 1);
      const v = j / (N - 1);
      aGrid[idx * 2] = u;
      aGrid[idx * 2 + 1] = v;
      uv[idx * 2] = u;
      uv[idx * 2 + 1] = v;
      aNormal[idx * 3 + 2] = 1;
    }
  }
  const index = new Uint16Array((N - 1) * (N - 1) * 6);
  let indexOffset = 0;
  for (let j = 0; j < N - 1; j += 1) {
    for (let i = 0; i < N - 1; i += 1) {
      const a = j * N + i;
      const b = a + 1;
      const c = a + N;
      const d = c + 1;
      index[indexOffset++] = a;
      index[indexOffset++] = c;
      index[indexOffset++] = b;
      index[indexOffset++] = b;
      index[indexOffset++] = c;
      index[indexOffset++] = d;
    }
  }
  const geometry = new Geometry(gl, {
    aGrid: { size: 2, data: aGrid },
    uv: { size: 2, data: uv },
    aOffset: { size: 3, data: aOffset },
    aNormal: { size: 3, data: aNormal },
    index: { data: index }
  });
  const texture = new Texture(gl, { generateMipmaps: false, flipY: false });
  const program = new Program(gl, {
    vertex: VERT,
    fragment: FRAG,
    transparent: true,
    cullFace: null,
    uniforms: {
      tMap: { value: texture },
      uHasImage: { value: 0 },
      uHighlight: { value: [1, 1, 1] },
      uShading: { value: options.shading },
      uRes: { value: [1, 1] },
      uRadius: { value: options.borderRadius },
      uAspect: { value: 1 },
      uTilt: { value: options.tilt * Math.PI / 180 },
      uDist: { value: DIST },
      uFit: { value: FIT },
      uUvScale: { value: [1, 1] },
      uUvOffset: { value: [0, 0] }
    }
  });
  const mesh = new Mesh(gl, { geometry, program });
  const baseX = new Float32Array(nodeCount);
  const baseY = new Float32Array(nodeCount);
  const pos = new Float32Array(nodeCount * 3);
  const vel = new Float32Array(nodeCount * 3);
  const accel = new Float32Array(nodeCount * 3);
  let aspect = 1;
  let destroyed = false;
  let ready = false;
  let resumeTimer = 0;
  gl.canvas.className = "ad-elastic-mesh-canvas";
  container.appendChild(gl.canvas);
  const imageElement = new Image();
  imageElement.crossOrigin = "anonymous";
  imageElement.onload = () => {
    if (destroyed) return;
    texture.image = imageElement;
    updateTextureFit();
    program.uniforms.uHasImage.value = 1;
    ready = true;
    gl.canvas.addClass?.("is-ready");
    gl.canvas.classList.add("is-ready");
  };
  imageElement.src = image;
  function refreshBase() {
    for (let idx = 0; idx < nodeCount; idx += 1) {
      baseX[idx] = (aGrid[idx * 2] * 2 - 1) * aspect;
      baseY[idx] = 1 - aGrid[idx * 2 + 1] * 2;
    }
  }
  function resize() {
    const width = container.offsetWidth || 1;
    const height = container.offsetHeight || 1;
    renderer.setSize(width, height);
    aspect = width / height;
    program.uniforms.uAspect.value = aspect;
    program.uniforms.uRes.value = [width, height];
    updateTextureFit();
    refreshBase();
  }
  function updateTextureFit() {
    if (!imageElement.naturalWidth || !imageElement.naturalHeight) return;
    const containerRect = container.getBoundingClientRect();
    const width = containerRect.width || 1;
    const height = containerRect.height || 1;
    const imageAspect = imageElement.naturalWidth / imageElement.naturalHeight;
    const source = options.sourceElement;
    if (source?.isConnected) {
      const sourceRect = source.getBoundingClientRect();
      const style = getComputedStyle(source);
      const positionParts = style.objectPosition.trim().split(/\s+/);
      const positionValue = (part, fallback) => {
        const value = parseFloat(part);
        return Number.isFinite(value) && part?.includes("%") ? value / 100 : fallback;
      };
      const positionX = positionValue(positionParts[0], 0.5);
      const positionY = positionValue(positionParts[1], 0.5);
      const boxWidth = sourceRect.width || width;
      const boxHeight = sourceRect.height || height;
      const boxAspect = boxWidth / boxHeight;
      let renderedWidth;
      let renderedHeight;
      if (imageAspect > boxAspect) {
        renderedHeight = boxHeight;
        renderedWidth = renderedHeight * imageAspect;
      } else {
        renderedWidth = boxWidth;
        renderedHeight = renderedWidth / imageAspect;
      }
      const renderedLeft = sourceRect.left + (boxWidth - renderedWidth) * positionX;
      const renderedTop = sourceRect.top + (boxHeight - renderedHeight) * positionY;
      program.uniforms.uUvScale.value = [width / renderedWidth, height / renderedHeight];
      program.uniforms.uUvOffset.value = [
        (containerRect.left - renderedLeft) / renderedWidth,
        (containerRect.top - renderedTop) / renderedHeight
      ];
      return;
    }
    const viewAspect = width / height;
    const scaleX = imageAspect > viewAspect ? viewAspect / imageAspect : 1;
    const scaleY = imageAspect > viewAspect ? 1 : imageAspect / viewAspect;
    program.uniforms.uUvScale.value = [scaleX, scaleY];
    program.uniforms.uUvOffset.value = [(1 - scaleX) / 2, (1 - scaleY) / 2];
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false, targetActive: false };
  function toPlane(clientX, clientY) {
    const rect = container.getBoundingClientRect();
    const clipX = (clientX - rect.left) / Math.max(rect.width, 1) * 2 - 1;
    const clipY = 1 - (clientY - rect.top) / Math.max(rect.height, 1) * 2;
    const tilt = options.tilt * Math.PI / 180;
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    const a = clipY / (ct * FIT * DIST);
    const py = a * DIST / (1 + a * st);
    const perspective2 = DIST / (DIST - py * st);
    pointer.tx = clipX * aspect / (perspective2 * FIT);
    pointer.ty = py;
  }
  function onMove(event) {
    toPlane(event.clientX, event.clientY);
    pointer.targetActive = true;
  }
  function onEnter(event) {
    clearTimeout(resumeTimer);
    container.classList.add("is-mesh-interacting");
    updateTextureFit();
    toPlane(event.clientX, event.clientY);
    pointer.x = pointer.tx;
    pointer.y = pointer.ty;
    pointer.targetActive = true;
    gl.canvas.classList.add("is-interacting");
  }
  function onLeave() {
    pointer.targetActive = false;
    gl.canvas.classList.remove("is-interacting");
    resumeTimer = window.setTimeout(() => container.classList.remove("is-mesh-interacting"), 360);
  }
  container.addEventListener("pointermove", onMove);
  container.addEventListener("pointerenter", onEnter);
  container.addEventListener("pointerleave", onLeave);
  const STEP = 1 / 120;
  const MAX_SUB = 5;
  let accumulated = 0;
  let last = performance.now();
  function substep() {
    const retain = 1 - options.damping;
    const coupling = 0.06 + options.wobble * 0.032;
    const active = pointer.active;
    const radius = Math.max(0.08, options.grabRadius) * 1.4;
    const inverseRadius = 1 / radius;
    const force = options.pull * 9e-3;
    for (let j = 0; j < N; j += 1) {
      for (let i = 0; i < N; i += 1) {
        const idx = j * N + i;
        const offset = idx * 3;
        const ox = pos[offset];
        const oy = pos[offset + 1];
        const oz = pos[offset + 2];
        let ax = -options.stiffness * ox;
        let ay = -options.stiffness * oy;
        let az = -options.stiffness * oz;
        let sumX = 0;
        let sumY = 0;
        let sumZ = 0;
        let count = 0;
        const addNeighbor = (neighbor) => {
          const n = neighbor * 3;
          sumX += pos[n];
          sumY += pos[n + 1];
          sumZ += pos[n + 2];
          count += 1;
        };
        if (i > 0) addNeighbor(idx - 1);
        if (i < N - 1) addNeighbor(idx + 1);
        if (j > 0) addNeighbor(idx - N);
        if (j < N - 1) addNeighbor(idx + N);
        ax += coupling * (sumX - count * ox);
        ay += coupling * (sumY - count * oy);
        az += coupling * (sumZ - count * oz);
        if (active) {
          const dx = pointer.x - (baseX[idx] + ox);
          const dy = pointer.y - (baseY[idx] + oy);
          const distance2 = Math.sqrt(dx * dx + dy * dy);
          const normalized = distance2 * inverseRadius;
          if (normalized < 1) {
            const bump = 1 - normalized * normalized;
            az += force * bump * bump * 6;
            if (distance2 > 1e-4) {
              const pinch = normalized * (1 - normalized) * (1 - normalized) * 6.75;
              const direction = force * pinch * 1.6 / distance2;
              ax += dx * direction;
              ay += dy * direction;
            }
          }
        }
        accel[offset] = ax;
        accel[offset + 1] = ay;
        accel[offset + 2] = az;
      }
    }
    for (let idx = 0; idx < nodeCount; idx += 1) {
      const offset = idx * 3;
      for (let axis = 0; axis < 3; axis += 1) {
        const velocity = (vel[offset + axis] + accel[offset + axis]) * retain;
        vel[offset + axis] = velocity;
        pos[offset + axis] = Math.max(-1.2, Math.min(1.2, pos[offset + axis] + velocity));
      }
    }
  }
  function commit() {
    for (let j = 0; j < N; j += 1) {
      for (let i = 0; i < N; i += 1) {
        const idx = j * N + i;
        const offset = idx * 3;
        const leftIndex = i > 0 ? idx - 1 : idx;
        const rightIndex = i < N - 1 ? idx + 1 : idx;
        const downIndex = j > 0 ? idx - N : idx;
        const upIndex = j < N - 1 ? idx + N : idx;
        const left = leftIndex * 3;
        const right = rightIndex * 3;
        const down = downIndex * 3;
        const up = upIndex * 3;
        const tangentXx = baseX[rightIndex] + pos[right] - baseX[leftIndex] - pos[left];
        const tangentXy = baseY[rightIndex] + pos[right + 1] - baseY[leftIndex] - pos[left + 1];
        const tangentXz = pos[right + 2] - pos[left + 2];
        const tangentYx = baseX[upIndex] + pos[up] - baseX[downIndex] - pos[down];
        const tangentYy = baseY[upIndex] + pos[up + 1] - baseY[downIndex] - pos[down + 1];
        const tangentYz = pos[up + 2] - pos[down + 2];
        let nx = tangentXy * tangentYz - tangentXz * tangentYy;
        let ny = tangentXz * tangentYx - tangentXx * tangentYz;
        let nz = tangentXx * tangentYy - tangentXy * tangentYx;
        if (nz < 0) {
          nx = -nx;
          ny = -ny;
          nz = -nz;
        }
        const length3 = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
        aNormal[offset] = nx / length3;
        aNormal[offset + 1] = ny / length3;
        aNormal[offset + 2] = nz / length3;
        aOffset[offset] = pos[offset];
        aOffset[offset + 1] = pos[offset + 1];
        aOffset[offset + 2] = pos[offset + 2];
      }
    }
    geometry.attributes.aOffset.needsUpdate = true;
    geometry.attributes.aNormal.needsUpdate = true;
  }
  let animationFrame = 0;
  function frame(now) {
    if (destroyed) return;
    animationFrame = requestAnimationFrame(frame);
    let delta = Math.min(0.25, (now - last) / 1e3);
    last = now;
    const interpolation = 1 - Math.exp(-Math.max(delta, 1e-4) / 0.06);
    pointer.x += (pointer.tx - pointer.x) * interpolation;
    pointer.y += (pointer.ty - pointer.y) * interpolation;
    pointer.active = pointer.targetActive && ready;
    accumulated += delta;
    let substeps = 0;
    while (accumulated >= STEP && substeps < MAX_SUB) {
      substep();
      accumulated -= STEP;
      substeps += 1;
    }
    if (accumulated > STEP) accumulated = 0;
    commit();
    renderer.render({ scene: mesh });
  }
  animationFrame = requestAnimationFrame(frame);
  return () => {
    if (destroyed) return;
    destroyed = true;
    cancelAnimationFrame(animationFrame);
    clearTimeout(resumeTimer);
    container.classList.remove("is-mesh-interacting");
    resizeObserver.disconnect();
    container.removeEventListener("pointermove", onMove);
    container.removeEventListener("pointerenter", onEnter);
    container.removeEventListener("pointerleave", onLeave);
    gl.canvas.remove();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
var DIST, FIT, VERT, FRAG;
var init_elastic_mesh = __esm({
  "src/elastic-mesh.js"() {
    init_src();
    DIST = 4.6;
    FIT = 1;
    VERT = `
precision highp float;
attribute vec2 aGrid;
attribute vec2 uv;
attribute vec3 aOffset;
attribute vec3 aNormal;
uniform float uAspect;
uniform float uTilt;
uniform float uDist;
uniform float uFit;
uniform vec2 uUvScale;
uniform vec2 uUvOffset;
varying vec2 vUv;
varying vec3 vNormal;
varying float vDepth;
void main() {
  vUv = uUvOffset + uv * uUvScale;
  vec2 base = vec2((aGrid.x * 2.0 - 1.0) * uAspect, 1.0 - aGrid.y * 2.0);
  vec3 p = vec3(base + aOffset.xy, aOffset.z);
  float ct = cos(uTilt);
  float st = sin(uTilt);
  float ry = p.y * ct - p.z * st;
  float rz = p.y * st + p.z * ct;
  p.y = ry;
  p.z = rz;
  float persp = uDist / (uDist - p.z);
  vec2 clip = vec2(p.x / uAspect, p.y) * persp * uFit;
  vNormal = aNormal;
  vDepth = aOffset.z;
  gl_Position = vec4(clip, 0.0, 1.0);
}`;
    FRAG = `
precision highp float;
varying vec2 vUv;
varying vec3 vNormal;
varying float vDepth;
uniform sampler2D tMap;
uniform float uHasImage;
uniform vec3 uHighlight;
uniform float uShading;
uniform vec2 uRes;
uniform float uRadius;
void main() {
  vec3 base = texture2D(tMap, vUv).rgb;
  vec3 N = normalize(vNormal);
  vec3 L = normalize(vec3(-0.35, 0.55, 0.78));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float diff = clamp(dot(N, L), 0.0, 1.0);
  float specRaw = pow(clamp(dot(N, H), 0.0, 1.0), 26.0);
  float specFlat = pow(clamp(H.z, 0.0, 1.0), 26.0);
  float spec = clamp((specRaw - specFlat) / (1.0 - specFlat), 0.0, 1.0);
  float ao = clamp(1.0 + vDepth * 0.45, 0.65, 1.25);
  vec3 lit = base * (1.0 - uShading * 0.28);
  lit += base * diff * uShading * 0.55;
  lit *= ao;
  lit += uHighlight * spec * uShading * 0.25;
  vec2 p = (vUv - 0.5) * uRes;
  vec2 halfRes = uRes * 0.5;
  float r = min(uRadius, min(halfRes.x, halfRes.y));
  vec2 q = abs(p) - (halfRes - r);
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float alpha = 1.0 - smoothstep(-1.25, 1.25, sd);
  if (alpha <= 0.002) discard;
  gl_FragColor = vec4(lit, alpha);
}`;
  }
});

// src/audio-meter.ps1
var require_audio_meter = __commonJS({
  "src/audio-meter.ps1"(exports2, module2) {
    module2.exports = `Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;

public enum EDataFlow { eRender = 0, eCapture = 1, eAll = 2 }
public enum ERole { eConsole = 0, eMultimedia = 1, eCommunications = 2 }

[ComImport, Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IMMDeviceEnumerator {
    int EnumAudioEndpoints(EDataFlow dataFlow, int stateMask, out object devices);
    int GetDefaultAudioEndpoint(EDataFlow dataFlow, ERole role, out IMMDevice endpoint);
    int GetDevice(string id, out IMMDevice device);
    int RegisterEndpointNotificationCallback(IntPtr client);
    int UnregisterEndpointNotificationCallback(IntPtr client);
}

[ComImport, Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IMMDevice {
    int Activate(ref Guid iid, int clsCtx, IntPtr activationParams, [MarshalAs(UnmanagedType.IUnknown)] out object instance);
    int OpenPropertyStore(int access, out IntPtr properties);
    int GetId([MarshalAs(UnmanagedType.LPWStr)] out string id);
    int GetState(out int state);
}

[ComImport, Guid("C02216F6-8C67-4B5B-9D00-D008E73E0064"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IAudioMeterInformation {
    int GetPeakValue(out float peak);
    int GetMeteringChannelCount(out int channelCount);
    int GetChannelsPeakValues(int channelCount, [Out, MarshalAs(UnmanagedType.LPArray, SizeParamIndex = 0)] float[] peakValues);
    int QueryHardwareSupport(out int hardwareSupportMask);
}

public static class AlexDeskAudioMeter {
    static IAudioMeterInformation meter;

    static void Connect() {
        var type = Type.GetTypeFromCLSID(new Guid("BCDE0395-E52F-467C-8E3D-C4579291692E"));
        var enumerator = (IMMDeviceEnumerator)Activator.CreateInstance(type);
        IMMDevice device;
        Marshal.ThrowExceptionForHR(enumerator.GetDefaultAudioEndpoint(EDataFlow.eRender, ERole.eMultimedia, out device));
        var iid = new Guid("C02216F6-8C67-4B5B-9D00-D008E73E0064");
        object instance;
        Marshal.ThrowExceptionForHR(device.Activate(ref iid, 23, IntPtr.Zero, out instance));
        meter = (IAudioMeterInformation)instance;
    }

    public static float Read() {
        if (meter == null) Connect();
        float peak;
        var result = meter.GetPeakValue(out peak);
        if (result != 0) {
            meter = null;
            Connect();
            Marshal.ThrowExceptionForHR(meter.GetPeakValue(out peak));
        }
        return Math.Max(0f, Math.Min(1f, peak));
    }
}
'@

$culture = [System.Globalization.CultureInfo]::InvariantCulture
while ($true) {
    try {
        $peak = [AlexDeskAudioMeter]::Read()
        [Console]::Out.WriteLine($peak.ToString("F5", $culture))
        [Console]::Out.Flush()
    } catch {
        [Console]::Error.WriteLine($_.Exception.Message)
        [Console]::Error.Flush()
    }
    Start-Sleep -Milliseconds 45
}
`;
  }
});

// assets/examples/rainy-city.webp
var require_rainy_city = __commonJS({
  "assets/examples/rainy-city.webp"(exports2, module2) {
    module2.exports = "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";
  }
});

// assets/examples/morning-blossom.webp
var require_morning_blossom = __commonJS({
  "assets/examples/morning-blossom.webp"(exports2, module2) {
    module2.exports = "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";
  }
});

// src/main.js
var {
  Plugin,
  Platform,
  ItemView,
  PluginSettingTab,
  Modal,
  Setting,
  Notice,
  TFile,
  normalizePath,
  setIcon,
  MarkdownRenderer,
  getLanguage
} = require("obsidian");
var { createI18n, defaultText } = require_i18n();
var { t, language, locale, settingText, migrateTextSettings, formatDate, weekdays: weekdayNames, formatNumber } = createI18n(getLanguage);
var { createElasticMesh: createElasticMesh2 } = (init_elastic_mesh(), __toCommonJS(elastic_mesh_exports));
var audioMeterModule = require_audio_meter();
var AUDIO_METER_SCRIPT = audioMeterModule.default || audioMeterModule;
var EXAMPLE_BANNERS = [
  {
    path: "Daily Desk Examples/images/rainy-city.webp",
    data: require_rainy_city()
  },
  {
    path: "Daily Desk Examples/images/morning-blossom.webp",
    data: require_morning_blossom()
  }
];
var VIEW_TYPE = "alex-desk-view";
var DEFAULT_SETTINGS = {
  autoOpen: true,
  displayName: "",
  avatarPath: "",
  avatarPositionY: 50,
  heroCaption: "",
  heroImages: "",
  carouselEnabled: true,
  carouselSeconds: 8,
  heroAutoPan: true,
  heroImagePositions: {},
  systemSpectrumEnabled: false,
  systemSpectrumColor: "",
  systemSpectrumStyle: "soft-bars",
  systemSpectrumThreshold: 12,
  colorMode: "auto",
  palette: "reading",
  insightsTitle: "",
  insightMetrics: "notes,characters,monthUpdates,activeDays",
  todayTitle: "",
  heatmapTitle: "",
  heatmapWeeks: 26,
  rediscoverySoundEnabled: true,
  rediscoverySoundVolume: 0.22,
  birthDate: "",
  lifeProgressTitle: "",
  lifeProgressMark: "",
  lifeProgressMarkColor: "",
  lifeProgressMarkFont: "PingFang SC",
  dailyFolder: "Daily Notes",
  clippingsFolder: "Clippings",
  taskFolders: "",
  recentLimit: 4
};
var METRIC_LABELS = {
  notes: "\u5168\u5E93\u7B14\u8BB0",
  characters: "\u5168\u5E93\u5B57\u6570",
  monthUpdates: "\u672C\u6708\u6709\u6539\u52A8\u7B14\u8BB0",
  activeDays: "\u672C\u6708\u65E5\u8BB0\u5929\u6570",
  todayCharacters: "\u4ECA\u65E5\u65E5\u8BB0\u5B57\u6570",
  monthCharacters: "\u672C\u6708\u65E5\u8BB0\u5B57\u6570"
};
var PALETTES = /* @__PURE__ */ new Set(["reading", "monochrome", "pink", "ocean"]);
function el(parent, tag, cls = "", text = "") {
  return parent.createEl(tag, { cls, text });
}
function base64ArrayBuffer(source) {
  const bytes = Buffer.from(source, "base64");
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}
function exampleNotes() {
  const imageInstruction = language() === "zh" ? "\u6253\u5F00 Daily Desk \u8BBE\u7F6E \u2192 \u5C01\u9762\u56FE\u7247 \u2192 \u9009\u62E9\u5C01\u9762\u56FE\u7247\uFF0C\u5728\u6587\u4EF6\u5939\u4E2D\u70B9\u9009\u56FE\u7247\uFF0C\u6309\u9009\u62E9\u987A\u5E8F\u8F6E\u64AD\u3002\u4E0B\u65B9\u662F\u8FD9\u5F20\u793A\u4F8B\u56FE\u5728\u4ED3\u5E93\u91CC\u7684\u76F8\u5BF9\u8DEF\u5F84\u3002" : "In Daily Desk settings, open Cover images \u2192 Choose cover images. Pick images in carousel order. The example below shows this image\u2019s vault-relative path.";
  if (language() === "zh") {
    return [
      {
        path: "Daily Desk Examples/\u96E8\u591C\u57CE\u5E02.md",
        content: `# \u96E8\u591C\u57CE\u5E02

\u8FD9\u662F Daily Desk \u81EA\u5E26\u7684\u7B2C\u4E00\u5F20\u793A\u4F8B\u6A2A\u5E45\u3002

![[Daily Desk Examples/images/rainy-city.webp]]

> [!tip] \u5982\u4F55\u628A\u56FE\u7247\u653E\u8FDB\u6A2A\u5E45
> ${imageInstruction}
>
> \`Daily Desk Examples/images/rainy-city.webp\`

\u70B9\u51FB\u4E3B\u9875\u6A2A\u5E45\u53F3\u4E0A\u89D2\u7684\u7B14\u8BB0\u6309\u94AE\uFF0C\u53EF\u4EE5\u4ECE\u56FE\u7247\u8FD4\u56DE\u8FD9\u7BC7\u6765\u6E90\u7B14\u8BB0\u3002
`
      },
      {
        path: "Daily Desk Examples/\u6668\u5149\u82B1\u6811.md",
        content: `# \u6668\u5149\u82B1\u6811

\u8FD9\u662F Daily Desk \u81EA\u5E26\u7684\u7B2C\u4E8C\u5F20\u793A\u4F8B\u6A2A\u5E45\u3002\u4F60\u53EF\u4EE5\u4ECE\u4ED3\u5E93\u4E2D\u9009\u62E9\u81EA\u5DF1\u7684\u56FE\u7247\u52A0\u5165\u8F6E\u64AD\u3002

![[Daily Desk Examples/images/morning-blossom.webp]]

> [!tip] \u9009\u62E9\u5C01\u9762\u56FE\u7247
> ${imageInstruction}
>
> \`Daily Desk Examples/images/morning-blossom.webp\`

\u5728\u9009\u56FE\u5668\u4E2D\u70B9\u51FB\u5DF2\u9009\u56FE\u7247\u65C1\u7684 \xD7 \u5373\u53EF\u79FB\u51FA\u8F6E\u64AD\u3002\u56FE\u7247\u548C\u793A\u4F8B\u7B14\u8BB0\u4ECD\u4FDD\u5B58\u5728\u4ED3\u5E93\u4E2D\u3002
`
      }
    ];
  }
  return [
    {
      path: "Daily Desk Examples/Rainy City.md",
      content: `# Rainy City

This is the first example banner included with Daily Desk.

![[Daily Desk Examples/images/rainy-city.webp]]

> [!tip] Add an image to the banner
> ${imageInstruction}
>
> \`Daily Desk Examples/images/rainy-city.webp\`

Use the note button in the banner's top-right corner to return to this source note.
`
    },
    {
      path: "Daily Desk Examples/Morning Blossom.md",
      content: `# Morning Blossom

This is the second example banner included with Daily Desk. Choose images from your vault to add to the carousel.

![[Daily Desk Examples/images/morning-blossom.webp]]

> [!tip] Choose cover images
> ${imageInstruction}
>
> \`Daily Desk Examples/images/morning-blossom.webp\`

Tap \xD7 beside a selected image to remove it from the carousel. The example note and image will stay in your vault.
`
    }
  ];
}
function gummyArrow(parent) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M8.3 6.7C9.95 8.3 11.8 10.05 13.55 11.55C13.9 11.85 13.9 12.35 13.55 12.65C11.8 14.15 9.95 15.9 8.3 17.5");
  svg.appendChild(path);
  parent.appendChild(svg);
}
function plainText(source) {
  return String(source || "").replace(/^---[\s\S]*?---/m, "").replace(/```[\s\S]*?```/g, "").replace(/!\[\[[^\]]+\]\]/g, "").replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, alias) => alias || target).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/<[^>]+>/g, "").replace(/[#>*_`~=-]/g, "").replace(/\s+/g, " ").trim();
}
function withoutMarkdownImages(source) {
  return String(source || "").replace(/!\[\[[^\]]+\]\]/g, "").replace(/!\[[^\]]*\]\([^)]+\)/g, "").replace(/<img\b[^>]*>/gi, "").trim();
}
function clampRenderedText(container, limit = 32) {
  const nodes = [];
  const walker = document.createTreeWalker(container, 4);
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const fullText = Array.from(String(container.textContent || "").replace(/\s+/g, " ").trim());
  if (fullText.length <= limit) return;
  let remaining = limit;
  let lastKept = null;
  let previousWasSpace = false;
  nodes.forEach((node) => {
    if (remaining <= 0) {
      node.nodeValue = "";
      return;
    }
    let nextValue = "";
    for (const character of Array.from(node.nodeValue || "")) {
      const isSpace = /\s/.test(character);
      if (isSpace && (previousWasSpace || !nextValue && !lastKept)) continue;
      const normalized = isSpace ? " " : character;
      if (remaining <= 0) break;
      nextValue += normalized;
      remaining -= 1;
      previousWasSpace = isSpace;
    }
    node.nodeValue = nextValue;
    if (nextValue.trim()) lastKept = node;
  });
  if (lastKept) lastKept.nodeValue = `${lastKept.nodeValue.replace(/[.…\s]+$/u, "")}\u2026`;
}
function excerpt(source, limit = 180) {
  const text = plainText(source);
  return text.length > limit ? `${text.slice(0, limit).trim()}\u2026` : text;
}
function countCharacters(source) {
  return plainText(source).replace(/\s/g, "").length;
}
function compactNumber(value) {
  return formatNumber(value, true);
}
function greeting(hour) {
  if (hour < 6) return t("\u591C\u6DF1\u4E86");
  if (hour < 11) return t("\u65E9\u4E0A\u597D");
  if (hour < 14) return t("\u4E2D\u5348\u597D");
  if (hour < 18) return t("\u4E0B\u5348\u597D");
  return t("\u665A\u4E0A\u597D");
}
function heatLevel(count) {
  if (!count) return 0;
  if (count < 200) return 1;
  if (count < 600) return 2;
  if (count < 1200) return 3;
  return 4;
}
var AlexDeskView = class extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.renderId = 0;
    this.heroIndex = 0;
    this.carouselTimer = 0;
    this.insightDetailKey = "";
    this.rediscoveryIndex = 0;
    this.optionWheelFrame = 0;
    this.optionWheelTimer = 0;
    this.wheelLastTick = 0;
    this.wheelAudioContext = null;
    this.lifeWheelFrame = 0;
    this.lifeWheelTimer = 0;
    this.calendarLayer = null;
    this.calendarOutsideHandler = null;
    this.calendarViewportHandler = null;
    this.calendarResizeObserver = null;
    this.spectrumFrame = 0;
    this.spectrumLastSoundAt = 0;
    this.heroMeshCleanup = null;
    this.heroMeshToken = 0;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "Daily Desk";
  }
  getIcon() {
    return "sparkles";
  }
  async onOpen() {
    this.deskClosed = false;
    this.plugin.views.add(this);
    this.contentEl.addClass("alex-desk-root");
    if (Platform?.isMobile) {
      this.bindMobileBars();
      this.bindMobileHeader();
    }
    const observer = new MutationObserver(() => {
      this.applyAppearance();
      const button = this.contentEl.querySelector(".ad-greeting-tools .ad-tool-button");
      if (button) this.syncModeButton(button);
      if (this.calendarLayer) {
        this.calendarLayer.toggleClass("is-night", this.effectiveMode() === "night");
        this.calendarLayer.toggleClass("is-day", this.effectiveMode() === "day");
      }
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    this.register(() => observer.disconnect());
    await this.render();
  }
  bindMobileHeader() {
    const root = this.contentEl;
    const header = root.closest(".workspace-leaf-content")?.querySelector(".view-header");
    if (!header) return;
    const align = () => {
      const bounds = header.getBoundingClientRect();
      const host = root.closest(".workspace-leaf-content").getBoundingClientRect();
      if (bounds.height) root.style.setProperty("--ad-tools-top", Math.max(0, bounds.bottom - host.top) + 10 + "px");
    };
    const observer = new ResizeObserver(align);
    observer.observe(header);
    this.registerDomEvent(window, "resize", align);
    this.register(() => observer.disconnect());
    align();
  }
  bindMobileBars() {
    const root = this.contentEl;
    const moving = "ad-is-scrolling";
    let touching = false;
    let timer;
    const show = () => {
      window.clearTimeout(timer);
      root.removeClass(moving);
    };
    const scheduleShow = () => {
      window.clearTimeout(timer);
      if (!touching) timer = window.setTimeout(show, 650);
    };
    const onScroll = (event) => {
      const hidden = root.hasClass(moving);
      if (event.target !== root && !touching && !hidden) return;
      if (!hidden) root.addClass(moving);
      scheduleShow();
    };
    const touchStart = () => {
      touching = true;
      window.clearTimeout(timer);
    };
    const touchEnd = (event) => {
      touching = event.touches.length > 0;
      if (!touching && root.hasClass(moving)) scheduleShow();
    };
    const reset = () => {
      touching = false;
      show();
    };
    const options = { passive: true, capture: true };
    this.registerDomEvent(root, "scroll", onScroll, options);
    this.registerDomEvent(root, "touchstart", touchStart, options);
    this.registerDomEvent(root, "touchend", touchEnd, options);
    this.registerDomEvent(root, "touchcancel", touchEnd, options);
    this.registerEvent(this.app.workspace.on("active-leaf-change", reset));
    this.register(reset);
  }
  async onClose() {
    this.deskClosed = true;
    this.plugin.views.delete(this);
    this.dismissHeatTip?.();
    window.clearInterval(this.carouselTimer);
    window.cancelAnimationFrame(this.optionWheelFrame);
    window.clearTimeout(this.optionWheelTimer);
    window.cancelAnimationFrame(this.lifeWheelFrame);
    window.cancelAnimationFrame(this.spectrumFrame);
    window.clearTimeout(this.lifeWheelTimer);
    if (this.calendarOutsideHandler) document.removeEventListener("pointerdown", this.calendarOutsideHandler, true);
    this.calendarOutsideHandler = null;
    if (this.calendarViewportHandler) {
      window.removeEventListener?.("resize", this.calendarViewportHandler);
      this.contentEl.removeEventListener("scroll", this.calendarViewportHandler);
    }
    this.calendarViewportHandler = null;
    this.calendarResizeObserver?.disconnect();
    this.calendarResizeObserver = null;
    this.calendarLayer?.remove();
    this.calendarLayer = null;
    this.heroMeshToken += 1;
    this.heroMeshCleanup?.();
    this.heroMeshCleanup = null;
    this.wheelAudioContext?.close?.().catch(() => {
    });
    this.wheelAudioContext = null;
  }
  effectiveMode() {
    const mode = this.plugin.settings.colorMode;
    if (!Platform?.isMobile && (mode === "day" || mode === "night")) return mode;
    return document.body.classList.contains("theme-dark") ? "night" : "day";
  }
  applyAppearance() {
    this.contentEl.classList.remove("is-day", "is-night", "palette-reading", "palette-monochrome", "palette-pink", "palette-ocean");
    this.contentEl.classList.add(`is-${this.effectiveMode()}`);
    const palette = PALETTES.has(this.plugin.settings.palette) ? this.plugin.settings.palette : "reading";
    this.contentEl.classList.add(`palette-${palette}`);
    this.contentEl.setAttribute("lang", locale());
    this.contentEl.dataset.language = language();
    this.contentEl.classList.add("ad-bookcloth");
  }
  captureScrollState() {
    const root = this.contentEl;
    const chart = root.querySelector(".ad-heatmap-plot .ad-heatmap-chart");
    const nested = [".ad-markdown-excerpt", ".ad-task-queue-list"].flatMap(
      (selector) => Array.from(root.querySelectorAll(selector), (node, index) => ({
        selector,
        index,
        top: Number(node.scrollTop) || 0,
        left: Number(node.scrollLeft) || 0
      }))
    );
    return {
      top: Number(root.scrollTop) || 0,
      left: Number(root.scrollLeft) || 0,
      // Measure from the newest week so a first render starts on today.
      heatmapRight: chart ? chart.scrollWidth - chart.clientWidth - chart.scrollLeft : 0,
      nested
    };
  }
  restoreScrollState(state) {
    if (!state) return;
    const restore = () => {
      this.contentEl.scrollTop = state.top;
      this.contentEl.scrollLeft = state.left;
      const chart = this.contentEl.querySelector(".ad-heatmap-plot .ad-heatmap-chart");
      if (chart) chart.scrollLeft = chart.scrollWidth - chart.clientWidth - state.heatmapRight;
      state.nested.forEach(({ selector, index, top, left }) => {
        const node = this.contentEl.querySelectorAll(selector)[index];
        if (!node) return;
        node.scrollTop = top;
        node.scrollLeft = left;
      });
    };
    restore();
    window.requestAnimationFrame(() => window.requestAnimationFrame(restore));
  }
  async render() {
    const id = ++this.renderId;
    const scrollState = this.captureScrollState();
    window.clearInterval(this.carouselTimer);
    window.cancelAnimationFrame(this.optionWheelFrame);
    window.clearTimeout(this.optionWheelTimer);
    window.cancelAnimationFrame(this.lifeWheelFrame);
    window.cancelAnimationFrame(this.spectrumFrame);
    window.clearTimeout(this.lifeWheelTimer);
    if (this.calendarOutsideHandler) document.removeEventListener("pointerdown", this.calendarOutsideHandler, true);
    this.calendarOutsideHandler = null;
    if (this.calendarViewportHandler) {
      window.removeEventListener?.("resize", this.calendarViewportHandler);
      this.contentEl.removeEventListener("scroll", this.calendarViewportHandler);
    }
    this.calendarViewportHandler = null;
    this.calendarResizeObserver?.disconnect();
    this.calendarResizeObserver = null;
    this.calendarLayer?.remove();
    this.calendarLayer = null;
    this.heroMeshToken += 1;
    this.heroMeshCleanup?.();
    this.heroMeshCleanup = null;
    this.optionWheelFrame = 0;
    this.lifeWheelFrame = 0;
    this.spectrumFrame = 0;
    this.spectrumLastSoundAt = performance.now();
    this.applyAppearance();
    const root = this.contentEl;
    const hasRenderedPage = Boolean(root.querySelector(".ad-page"));
    if (!hasRenderedPage) {
      root.empty();
      el(root, "div", "ad-loading", t("\u6B63\u5728\u6574\u7406\u4ECA\u5929\u7684\u684C\u9762\u2026"));
    }
    try {
      const data = await this.plugin.collectData();
      if (id !== this.renderId) return;
      this.dismissHeatTip?.();
      root.empty();
      this.renderPage(root, data);
      this.restoreScrollState(scrollState);
    } catch (error) {
      console.error("[Daily Desk]", error);
      if (hasRenderedPage) {
        this.restoreScrollState(scrollState);
        new Notice(t("\u684C\u9762\u6682\u65F6\u6CA1\u6709\u51C6\u5907\u597D"));
        return;
      }
      root.empty();
      const card = el(root, "div", "ad-error");
      el(card, "strong", "", t("\u684C\u9762\u6682\u65F6\u6CA1\u6709\u51C6\u5907\u597D"));
      el(card, "p", "", error.message || String(error));
      const retry = el(card, "button", "ad-solid-button", t("\u518D\u8BD5\u4E00\u6B21"));
      retry.addEventListener("click", () => this.render());
    }
  }
  renderPage(root, data) {
    const page = el(root, "div", "ad-page");
    if (!this.deskOpened) {
      this.deskOpened = true;
      page.addClass("is-arriving");
    }
    const cover = el(page, "div", "ad-cover");
    this.renderGreeting(cover, data);
    this.renderHero(cover, data);
    const spread = el(page, "div", "ad-spread");
    this.renderToday(spread, data);
    this.renderTaskQueue(spread, data.taskQueue);
    el(page, "h2", "ad-review-heading", language() === "zh" ? "\u7FFB\u770B\u8FC7\u53BB" : "Looking back");
    const dashboard = el(page, "div", "ad-dashboard");
    this.renderHeatmap(dashboard, data);
    if (!Platform?.isMobile) this.renderLifeProgress(dashboard, data.lifeProgress);
    el(page, "h2", "ad-review-heading", settingText(this.plugin.settings, "insightsTitle"));
    this.renderInsights(page, data);
  }
  renderGreeting(parent, data) {
    const section = el(parent, "header", "ad-greeting");
    const identity4 = el(section, "div", "ad-identity");
    const avatar = el(section, "div", "ad-avatar");
    if (data.avatarUrl) {
      const image = el(avatar, "img");
      image.src = data.avatarUrl;
      image.alt = t("{0} \u7684\u5934\u50CF", settingText(this.plugin.settings, "displayName"));
      const avatarPosition = Number(this.plugin.settings.avatarPositionY);
      image.style.objectPosition = `50% ${Number.isFinite(avatarPosition) ? Math.min(100, Math.max(0, avatarPosition)) : 50}%`;
    } else {
      avatar.appendText(settingText(this.plugin.settings, "displayName").slice(0, 1).toUpperCase());
    }
    const copy6 = el(identity4, "div", "ad-greeting-copy");
    const title = el(copy6, "h1");
    title.appendText(`${data.greeting}${language() === "zh" ? "\uFF0C" : ", "}`);
    el(title, "em", "", settingText(this.plugin.settings, "displayName"));
    if (Platform?.isMobile) return;
    const tools = el(section, "div", "ad-greeting-tools");
    el(tools, "span", "ad-desk-date", [data.dateLabel, data.weekday].filter(Boolean).join(" \xB7 "));
    const mode = el(tools, "button", "ad-tool-button");
    this.syncModeButton(mode);
    mode.addEventListener("click", () => this.toggleMode());
  }
  syncModeButton(button) {
    const night = this.effectiveMode() === "night";
    setIcon(button, night ? "sun" : "moon");
    const label = language() === "zh" ? night ? "\u5207\u6362\u5230\u767D\u5929\u6A21\u5F0F" : "\u5207\u6362\u5230\u9ED1\u591C\u6A21\u5F0F" : night ? "Switch to day mode" : "Switch to night mode";
    button.setAttribute("aria-label", label);
    button.title = label;
  }
  async toggleMode() {
    const previous = this.plugin.settings.colorMode;
    const refresh = () => {
      this.applyAppearance();
      const mode = this.contentEl.querySelector(".ad-greeting-tools .ad-tool-button");
      if (mode) this.syncModeButton(mode);
      if (this.calendarLayer) {
        const night = this.effectiveMode() === "night";
        this.calendarLayer.classList.toggle("is-night", night);
        this.calendarLayer.classList.toggle("is-day", !night);
      }
    };
    this.plugin.settings.colorMode = this.effectiveMode() === "night" ? "day" : "night";
    refresh();
    try {
      await this.plugin.saveSettings();
    } catch (error) {
      this.plugin.settings.colorMode = previous;
      refresh();
      console.error("[Daily Desk] Failed to save color mode", error);
      new Notice(language() === "zh" ? "\u65E5\u591C\u8BBE\u7F6E\u672A\u80FD\u4FDD\u5B58\uFF0C\u5DF2\u6062\u590D\u539F\u6A21\u5F0F\u3002" : "Could not save the display mode. Previous mode restored.");
    }
  }
  renderHero(parent, data) {
    const hero = el(parent, "section", "ad-hero");
    hero.toggleClass("is-auto-pan", this.plugin.settings.heroAutoPan !== false);
    this.heroImages = data.heroImages;
    this.heroSlides = [];
    if (data.heroImages.length) {
      this.heroIndex = (this.heroIndex % data.heroImages.length + data.heroImages.length) % data.heroImages.length;
      this.heroTrack = el(hero, "div", "ad-hero-track");
      data.heroImages.forEach((item, index) => {
        const slide = el(this.heroTrack, "button", "ad-hero-slide");
        slide.setAttribute("aria-label", item.noteFile ? t("\u6253\u5F00\u56FE\u7247\u6240\u5728\u7B14\u8BB0\uFF1A{0}", item.noteFile.basename) : item.name);
        const image = el(slide, "img", "ad-hero-image");
        image.src = item.url;
        image.alt = item.name;
        image.draggable = false;
        this.heroSlides.push({ slide, imageUrl: item.url, imageElement: image });
        const savedPosition = Number(this.plugin.settings.heroImagePositions?.[item.path]);
        if (Number.isFinite(savedPosition)) {
          image.style.setProperty("--ad-hero-pan", `${savedPosition}%`);
          slide.addClass("is-user-positioned");
        }
        this.bindHeroPan(slide, image, item);
        const panHint = el(slide, "span", "ad-pan-hint");
        const panIcon = el(panHint, "i");
        setIcon(panIcon, "grip-horizontal");
        el(panHint, "span", "", t("\u4E0A\u4E0B\u62D6\u52A8\u53D6\u666F"));
        if (!Platform?.isMobile) {
          const plate = el(slide, "span", "ad-image-plate");
          el(plate, "time", "", item.date);
          const source = el(plate, "span");
          setIcon(source, item.noteFile ? "file-text" : "image");
          const sourceName = el(source, "strong", "", item.noteFile?.basename || item.name);
          sourceName.setAttribute("title", item.noteFile?.basename || item.name);
        }
        slide.addEventListener("click", (event) => {
          if (slide.dataset.wasDragged === "true") {
            event.preventDefault();
            return;
          }
          if (item.noteFile) this.plugin.openFile(item.noteFile);
          else new Notice(t("\u4ED3\u5E93\u4E2D\u6682\u672A\u627E\u5230\u5F15\u7528\u8FD9\u5F20\u56FE\u7247\u7684\u7B14\u8BB0\u3002"));
        });
      });
      this.updateHeroTrack(false);
    } else {
      el(hero, "div", "ad-hero-fallback");
    }
    el(hero, "div", "ad-hero-shade");
    el(hero, "div", "ad-hero-blur");
    if (Platform?.isMobile) {
      const progress = data.lifeProgress;
      const days = progress.hasBirthDate ? progress.livedDays : progress.journalSpanDays;
      el(parent, "div", "ad-cover-life", (language() === "zh" ? "\u4EBA\u751F\u8FDB\u5EA6 \xB7 " : "Life timeline \xB7 ") + formatNumber(days) + (language() === "zh" ? " \u5929" : " days"));
    }
    const greetingCopy = parent.querySelector(".ad-greeting-copy");
    const heroCaption = settingText(this.plugin.settings, "heroCaption");
    if (heroCaption) {
      el(greetingCopy || hero, "strong", "ad-hero-caption", heroCaption);
    }
    this.renderSystemSpectrum(hero);
    this.heroDots = [];
    const controls = el(hero, "div", "ad-carousel");
    if (data.heroImages.length > 1) {
      const previous = el(controls, "button", "ad-carousel-arrow");
      previous.addClass("is-previous");
      gummyArrow(previous);
      previous.setAttribute("aria-label", t("\u4E0A\u4E00\u5F20\u5C01\u9762"));
      previous.addEventListener("click", () => this.changeHero(-1));
      const dots = el(controls, "span", "ad-dots");
      data.heroImages.forEach((_, index) => {
        const dot4 = el(dots, "button");
        dot4.setAttribute("aria-label", t("\u7B2C {0} \u5F20\u5C01\u9762", index + 1));
        dot4.addEventListener("click", () => {
          if (this.heroIndex !== index) this.playDeskSound("paper");
          this.heroIndex = index;
          this.updateHeroTrack(true);
        });
        this.heroDots.push(dot4);
      });
      const next = el(controls, "button", "ad-carousel-arrow");
      next.addClass("is-next");
      gummyArrow(next);
      next.setAttribute("aria-label", t("\u4E0B\u4E00\u5F20\u5C01\u9762"));
      next.addEventListener("click", () => this.changeHero(1));
    } else {
      el(controls, "span", "ad-single-dot");
    }
    this.updateHeroDots();
    if (this.plugin.settings.carouselEnabled && data.heroImages.length > 1) {
      const seconds = Math.max(3, Math.min(60, Number(this.plugin.settings.carouselSeconds) || 8));
      this.carouselTimer = window.setInterval(() => this.changeHero(1, false), seconds * 1e3);
    }
  }
  renderSystemSpectrum(hero) {
    if (Platform?.isMobile || this.plugin.settings.systemSpectrumEnabled !== true) return;
    const spectrum = el(hero, "div", "ad-system-spectrum");
    spectrum.setAttribute("aria-hidden", "true");
    const availableStyles = /* @__PURE__ */ new Set(["soft-bars", "mirror", "dots", "blocks"]);
    const selectedStyle = availableStyles.has(this.plugin.settings.systemSpectrumStyle) ? this.plugin.settings.systemSpectrumStyle : "soft-bars";
    spectrum.addClass(`style-${selectedStyle}`);
    const customColor = String(this.plugin.settings.systemSpectrumColor || "").trim();
    if (customColor) spectrum.style.setProperty("--ad-spectrum-color", customColor);
    const bars = Array.from({ length: 54 }, () => el(spectrum, "i"));
    const draw = () => {
      if (!spectrum.isConnected || this.plugin.settings.systemSpectrumEnabled !== true) return;
      const levels = this.plugin.readSystemSpectrum(bars.length);
      const now = performance.now();
      if (this.plugin.isSystemAudioAudible(levels)) this.spectrumLastSoundAt = now;
      const shouldHide = now - this.spectrumLastSoundAt >= 1e4;
      spectrum.toggleClass("is-silent-hidden", shouldHide);
      if (!levels) {
        spectrum.removeClass("is-listening");
        spectrum.removeClass("is-active");
        if (!this.plugin.systemAudioUnavailable || !shouldHide) this.spectrumFrame = window.requestAnimationFrame(draw);
        return;
      }
      let active = false;
      bars.forEach((bar, index) => {
        const level = levels?.[index] || 0;
        if (level > 0.035) active = true;
        bar.style.setProperty("--ad-spectrum-level", String(Math.max(0.16, Math.min(1, level))));
        bar.style.setProperty("--ad-spectrum-dot-offset", `${((0.5 - level) * 15).toFixed(2)}px`);
        bar.style.setProperty("--ad-spectrum-dot-scale", String((0.72 + level * 0.38).toFixed(3)));
      });
      spectrum.addClass("is-listening");
      spectrum.toggleClass("is-active", active);
      this.spectrumFrame = window.requestAnimationFrame(draw);
    };
    this.plugin.startSystemAudioCapture(false).finally(() => {
      if (!this.spectrumFrame && spectrum.isConnected) draw();
    });
    draw();
  }
  bindHeroPan(slide, image, item) {
    let drag = null;
    const clamp = (value) => Math.max(-6, Math.min(6, value));
    const currentPosition = () => {
      const inline = parseFloat(image.style.getPropertyValue("--ad-hero-pan"));
      return Number.isFinite(inline) ? inline : 0;
    };
    const applyPosition = (value) => {
      const next = clamp(value);
      image.style.setProperty("--ad-hero-pan", `${next}%`);
      return next;
    };
    const finish = async (event) => {
      if (!drag) return;
      const completed = drag;
      drag = null;
      slide.removeClass("is-panning");
      if (slide.hasPointerCapture?.(event.pointerId)) slide.releasePointerCapture(event.pointerId);
      if (!completed.moved) return;
      slide.dataset.wasDragged = "true";
      window.setTimeout(() => {
        slide.dataset.wasDragged = "false";
      }, 0);
      slide.addClass("is-user-positioned");
      const positions = { ...this.plugin.settings.heroImagePositions || {} };
      positions[item.path] = Number(currentPosition().toFixed(2));
      this.plugin.settings.heroImagePositions = positions;
      await this.plugin.saveSettings();
    };
    slide.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      drag = {
        pointerId: event.pointerId,
        startY: event.clientY,
        startPosition: currentPosition(),
        moved: false
      };
      slide.addClass("is-panning");
    });
    slide.addEventListener("pointermove", (event) => {
      if (!drag || drag.pointerId !== event.pointerId) return;
      const delta = event.clientY - drag.startY;
      if (!drag.moved && Math.abs(delta) > 4) {
        drag.moved = true;
        slide.setPointerCapture?.(event.pointerId);
      }
      if (!drag.moved) return;
      event.preventDefault();
      applyPosition(drag.startPosition + delta / Math.max(slide.clientHeight, 1) * 18);
    });
    slide.addEventListener("pointerup", finish);
    slide.addEventListener("pointercancel", finish);
  }
  changeHero(direction, manual = true) {
    if (!this.heroImages || this.heroImages.length < 2) return;
    if (manual) this.playDeskSound("paper");
    this.heroIndex = (this.heroIndex + direction + this.heroImages.length) % this.heroImages.length;
    this.updateHeroTrack(true);
  }
  updateHeroTrack(animate = true) {
    if (!this.heroTrack || !this.heroImages?.length) return;
    this.heroTrack.toggleClass("is-animated", animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (animate) this.deskMotion(this.heroSlides[this.heroIndex]?.slide, [
      { opacity: 0.62, filter: "sepia(.36)" },
      { opacity: 1, filter: "none" }
    ], 520);
    this.heroTrack.style.transform = `translate3d(-${this.heroIndex * 100}%, 0, 0)`;
    this.updateHeroDots();
    this.activateHeroMesh();
  }
  updateHeroDots() {
    this.heroDots?.forEach((dot4, index) => dot4.toggleClass("is-active", index === this.heroIndex));
    if (Platform?.isMobile) {
      const active = this.heroDots?.[this.heroIndex];
      const strip = active?.parentElement;
      if (strip && strip.scrollWidth > strip.clientWidth) {
        strip.scrollLeft += active.getBoundingClientRect().left - strip.getBoundingClientRect().left + (active.offsetWidth - strip.clientWidth) / 2;
      }
    }
  }
  activateHeroMesh() {
    const token = ++this.heroMeshToken;
    this.heroMeshCleanup?.();
    this.heroMeshCleanup = null;
    const current = this.heroSlides?.[this.heroIndex];
    const meshFactory = this.plugin.createElasticMesh;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!current?.slide?.isConnected || !current.imageUrl || typeof meshFactory !== "function") return;
    meshFactory(current.slide, current.imageUrl, {
      interaction: "hover",
      tilt: 0,
      shading: 0.78,
      resolution: 25,
      stiffness: 0.05,
      damping: 0.2,
      grabRadius: 0.6,
      pull: 0.4,
      wobble: 5,
      borderRadius: 30,
      sourceElement: current.imageElement
    }).then((cleanup) => {
      if (token !== this.heroMeshToken || !current.slide.isConnected) {
        cleanup?.();
        return;
      }
      this.heroMeshCleanup = cleanup;
    }).catch((error) => console.warn("[Daily Desk] Elastic banner unavailable", error));
  }
  renderInsights(parent, data) {
    const section = el(parent, "section", "ad-insights");
    const head = el(section, "header", "ad-section-title");
    el(head, "span", "ad-decor-line").createEl("i");
    el(head, "h2", "", settingText(this.plugin.settings, "insightsTitle"));
    const grid = el(section, "div", "ad-insight-grid");
    const selected = String(this.plugin.settings.insightMetrics || "").split(",").map((item) => item.trim()).filter((item) => data.insightMetrics[item]);
    const metricKeys = selected.length ? selected : ["notes", "characters", "monthUpdates", "activeDays"];
    metricKeys.forEach((key) => {
      const metric = data.insightMetrics[key];
      const card = el(grid, "button", `ad-insight-card ${this.insightDetailKey === key ? "is-active" : ""}`);
      const iconWrap = el(card, "span", "ad-insight-icon");
      setIcon(iconWrap, metric.icon);
      const copy6 = el(card, "span", "ad-insight-copy");
      el(copy6, "strong", "", compactNumber(metric.value));
      el(copy6, "small", "", metric.label);
      const disclosure = el(card, "i", "ad-insight-disclosure");
      setIcon(disclosure, this.insightDetailKey === key ? "chevron-up" : "chevron-down");
      card.addEventListener("click", () => {
        this.insightDetailKey = this.insightDetailKey === key ? "" : key;
        this.render();
      });
    });
    if (this.insightDetailKey && data.insightMetrics[this.insightDetailKey]) {
      const metric = data.insightMetrics[this.insightDetailKey];
      const detail = el(section, "div", "ad-insight-detail");
      const detailHead = el(detail, "header");
      el(detailHead, "strong", "", metric.detailTitle);
      el(detailHead, "span", "", t("{0} \u9879", formatNumber(metric.items.length)));
      const list = el(detail, "div", "ad-source-list");
      metric.items.forEach((item) => {
        const row = el(list, "button", "ad-source-row");
        const text = el(row, "span");
        el(text, "strong", "", item.label);
        el(text, "small", "", item.meta);
        const arrow = el(row, "i");
        setIcon(arrow, "arrow-up-right");
        row.addEventListener("click", () => this.plugin.openFile(item.file));
      });
      if (!metric.items.length) el(list, "p", "ad-source-empty", t("\u8FD9\u4E2A\u8303\u56F4\u5185\u8FD8\u6CA1\u6709\u53EF\u663E\u793A\u7684\u7B14\u8BB0\u3002"));
    }
  }
  panel(parent, title, className) {
    const panel = el(parent, "section", `ad-panel ${className}`);
    const head = el(panel, "header", "ad-panel-head");
    const titleWrap = el(head, "div", "ad-section-title");
    el(titleWrap, "span", "ad-decor-line").createEl("i");
    el(titleWrap, "h2", "", title);
    return { panel, head, body: el(panel, "div", "ad-panel-body") };
  }
  renderToday(parent, data) {
    const { panel, head, body } = this.panel(parent, settingText(this.plugin.settings, "todayTitle"), "ad-today-panel");
    let birdTimer;
    const sing = () => {
      panel.addClass("is-singing");
      window.clearTimeout(birdTimer);
      birdTimer = window.setTimeout(() => panel.removeClass("is-singing"), 850);
    };
    panel.addEventListener("click", sing);
    panel.addEventListener("touchmove", sing, { passive: true });
    panel.addEventListener("scroll", sing, true);
    const badge = el(head, "span", "ad-day-badge", t("\u4ECA\u65E5 {0} \u5B57", formatNumber(data.todayCharacters)));
    badge.setAttribute("aria-label", t("\u4ECA\u65E5\u5B57\u6570"));
    el(head, "span", "ad-robin").setAttribute("aria-hidden", "true");
    body.addClass("is-today-layout");
    if (!data.todayFile) {
      const empty = el(body, "div", "ad-today-empty");
      el(empty, "strong", "", t("\u4ECA\u5929\u8FD8\u662F\u4E00\u5F20\u767D\u7EB8"));
      el(empty, "span", "", t("\u5199\u4E0B\u7B2C\u4E00\u53E5\u8BDD\uFF0C\u5C31\u5DF2\u7ECF\u662F\u4E00\u6B21\u5F00\u59CB\u3002"));
      const emptyActions = el(body, "div", "ad-letter-actions");
      const emptyWrite = el(emptyActions, "button", "ad-write", language() === "zh" ? "\u5199\u4E00\u7B14" : "Write");
      emptyWrite.addEventListener("click", () => {
        this.playDeskSound("pen");
        this.plugin.openToday();
      });
      return;
    }
    body.addClass("is-populated");
    const mainArea = el(body, "div", "ad-today-main");
    const now = el(mainArea, "div", "ad-now-card");
    const nowCopy = el(now, "span");
    el(nowCopy, "strong", "", data.todayFile.basename);
    const excerptFrame = el(nowCopy, "div", "ad-markdown-frame");
    const excerptEl = el(excerptFrame, "div", "ad-markdown-excerpt");
    this.renderMarkdownExcerpt(excerptEl, data.todayMarkdown, data.todayFile.path);
    const actions = el(body, "div", "ad-letter-actions");
    const write = el(actions, "button", "ad-write");
    setIcon(el(write, "i"), "pen-line");
    el(write, "span", "", language() === "zh" ? "\u63A5\u7740\u5199" : "Continue");
    write.addEventListener("click", () => {
      this.playDeskSound("pen");
      this.plugin.openFile(data.todayFile);
    });
    now.addEventListener("click", (event) => {
      if (event.target.closest("a")) event.preventDefault();
    });
  }
  renderLifeProgress(parent, data) {
    const section = el(parent, "section", `ad-life-progress glass-surface ${data.hasBirthDate ? "" : "is-unset"}`);
    const head = el(section, "header", "ad-life-head");
    const identity4 = el(head, "div", "ad-life-identity");
    const lifeMark = settingText(this.plugin.settings, "lifeProgressMark").slice(0, 2);
    const lifeOrb = el(identity4, "span", "ad-life-orb", lifeMark);
    lifeOrb.addClass(lifeMark.length === 1 ? "is-single" : "is-pair");
    if (/^[a-z\d]{2}$/i.test(lifeMark)) lifeOrb.addClass("is-latin-pair");
    const lifeMarkColor = String(this.plugin.settings.lifeProgressMarkColor || "").trim();
    if (lifeMarkColor && CSS.supports("color", lifeMarkColor)) {
      lifeOrb.style.setProperty("--ad-life-mark-color", lifeMarkColor);
      lifeOrb.style.setProperty("color", lifeMarkColor, "important");
    }
    const lifeMarkFont = String(this.plugin.settings.lifeProgressMarkFont || "PingFang SC").trim();
    if (lifeMarkFont && CSS.supports("font-family", lifeMarkFont)) {
      lifeOrb.style.setProperty("--ad-life-mark-font", lifeMarkFont);
    }
    const copy6 = el(identity4, "div");
    el(copy6, "strong", "", settingText(this.plugin.settings, "lifeProgressTitle"));
    const daysLine = el(copy6, "span", "ad-life-days-line");
    el(daysLine, "em", "", data.hasBirthDate ? t("\u5DF2\u7ECF\u8D70\u8FC7") : t("\u8BB0\u5F55\u8DE8\u5EA6"));
    const daysSlot = el(daysLine, "b", "ad-life-days-slot");
    let displayedLifeDays = data.hasBirthDate ? data.livedDays : data.journalSpanDays;
    el(daysLine, "em", "", t("\u5929"));
    const digitModulo = (value) => (value % 10 + 10) % 10;
    const buildLifeDigits = (value) => {
      daysSlot.empty();
      formatNumber(value).split("").forEach((character) => {
        if (!/\d/.test(character)) {
          el(daysSlot, "i", "ad-life-digit-separator", character);
          return;
        }
        const digit = Number(character);
        const cell = el(daysSlot, "i", "ad-life-digit-cell");
        cell.dataset.digit = String(digit);
        cell._position = 20 + digit;
        const reel = el(cell, "span", "ad-life-digit-reel");
        for (let index = 0; index <= 40; index += 1) el(reel, "b", "", String(index % 10));
        reel.style.transition = "none";
        reel.style.transform = `translateY(${-cell._position * 1.28}em)`;
        window.requestAnimationFrame(() => {
          reel.style.transition = "";
        });
      });
    };
    buildLifeDigits(displayedLifeDays);
    const calendarJumpButton = el(head, "button", "ad-life-today-button is-visible");
    const calendarJumpIcon = el(calendarJumpButton, "i");
    setIcon(calendarJumpIcon, "calendar-days");
    el(calendarJumpButton, "span", "", t("\u65E5\u671F"));
    calendarJumpButton.setAttribute("aria-label", t("\u67E5\u770B\u5E76\u8DF3\u8F6C\u65E5\u671F"));
    calendarJumpButton.setAttribute("aria-haspopup", "dialog");
    calendarJumpButton.setAttribute("aria-expanded", "false");
    const wheel = el(section, "div", "ad-life-wheel");
    wheel.setAttribute("role", "listbox");
    wheel.setAttribute("tabindex", "0");
    wheel.setAttribute("aria-description", t("\u4F7F\u7528\u6EDA\u8F6E\u6216\u62D6\u52A8\u56DE\u770B\u8FC7\u53BB\u65E5\u671F"));
    el(wheel, "span", "ad-life-wheel-glow");
    const dateTrigger = el(wheel, "button", "ad-life-selected-label", t("\u4ECA\u5929"));
    const selectedLabel = dateTrigger;
    dateTrigger.setAttribute("aria-description", t("\u6253\u5F00\u65E5\u671F\u5B9A\u4F4D"));
    dateTrigger.setAttribute("aria-haspopup", "dialog");
    dateTrigger.setAttribute("aria-expanded", "false");
    const calendarLayer = document.body.createDiv({ cls: "ad-life-calendar-layer ad-book-calendar" });
    calendarLayer.addClass(`is-${this.effectiveMode()}`);
    this.calendarLayer = calendarLayer;
    const appearance = getComputedStyle(this.contentEl);
    ["--ad-bg", "--ad-card", "--ad-line", "--ad-accent", "--ad-text", "--ad-sub", "--ad-muted", "--ad-soft", "--ad-on-heat", "--ad-glass-strong"].forEach((property) => calendarLayer.style.setProperty(property, appearance.getPropertyValue(property)));
    const calendar = el(calendarLayer, "div", "ad-life-calendar");
    calendar.setAttribute("role", "dialog");
    calendar.setAttribute("aria-label", t("\u9009\u62E9\u4EBA\u751F\u8FDB\u5EA6\u65E5\u671F"));
    calendar.setAttribute("aria-hidden", "true");
    const returnButton = el(wheel, "button", "ad-life-calendar-trigger", t("\u56DE\u5230\u4ECA\u5929"));
    returnButton.disabled = true;
    const slotCount = 11;
    const centerSlot = Math.floor(slotCount / 2);
    const slots = Array.from({ length: slotCount }, (_, index) => {
      const button = el(wheel, "button", "ad-life-day");
      button.setAttribute("role", "option");
      el(button, "strong");
      el(button, "span");
      el(button, "i");
      el(button, "b", "ad-life-dial-tick");
      button.dataset.relative = String(index - centerSlot);
      return button;
    });
    let position = 0;
    let target = 0;
    let selectedOffset = 0;
    let lastFrame = performance.now();
    let drag = null;
    let dragMoved = false;
    const dayWidth = 58;
    const clamp = (value) => Math.max(0, Math.min(data.maxOffset, value));
    const entryForOffset = (offset) => {
      const key = window.moment().startOf("day").subtract(offset, "days").format("YYYY-MM-DD");
      return { key, entry: data.noteDays.get(key), moment: window.moment(key, "YYYY-MM-DD") };
    };
    const updateLifeDays = (offset) => {
      const nextValue = Math.max(0, (data.hasBirthDate ? data.livedDays : data.journalSpanDays) - offset);
      if (nextValue === displayedLifeDays) return;
      const previousText = formatNumber(displayedLifeDays);
      const nextText = formatNumber(nextValue);
      if (previousText.length !== nextText.length) {
        displayedLifeDays = nextValue;
        buildLifeDigits(nextValue);
        return;
      }
      const direction = nextValue < displayedLifeDays ? -1 : 1;
      const children = Array.from(daysSlot.children);
      nextText.split("").forEach((character, index) => {
        const cell = children[index];
        if (!cell || !/\d/.test(character) || cell.dataset.digit === character) return;
        const targetDigit = Number(character);
        let nextPosition = Number(cell._position);
        do
          nextPosition += direction;
        while (digitModulo(nextPosition) !== targetDigit);
        cell._position = nextPosition;
        cell.dataset.digit = character;
        const reel = cell.querySelector(".ad-life-digit-reel");
        const inertiaDelay = Math.max(0, nextText.length - 1 - index) * 18;
        reel.style.transitionDelay = `${inertiaDelay}ms`;
        reel.style.transform = `translateY(${-nextPosition * 1.28}em)`;
        window.clearTimeout(cell._rebaseTimer);
        cell._rebaseTimer = window.setTimeout(() => {
          if (cell._position >= 10 && cell._position <= 30) return;
          const rebased = 20 + Number(cell.dataset.digit);
          reel.style.transition = "none";
          cell._position = rebased;
          reel.style.transform = `translateY(${-rebased * 1.28}em)`;
          window.requestAnimationFrame(() => {
            reel.style.transition = "";
          });
        }, 520 + inertiaDelay);
      });
      displayedLifeDays = nextValue;
    };
    const updateSelected = (offset, withSound = true) => {
      const next = Math.round(clamp(offset));
      if (next === selectedOffset && selectedLabel.textContent) return;
      selectedOffset = next;
      const { moment } = entryForOffset(next);
      selectedLabel.setText(next === 0 ? t("\u4ECA\u5929") : formatDate(moment, "short"));
      updateLifeDays(next);
      returnButton.disabled = next === 0;
      returnButton.toggleClass("is-available", next > 0);
      if (withSound && this.contentEl.isConnected) this.playWheelTick();
    };
    const layoutDays = (value) => {
      const base = Math.floor(value);
      const fraction = value - base;
      slots.forEach((button, index) => {
        const relative = index - centerSlot;
        const offset = base + relative;
        const distance2 = relative - fraction;
        if (offset < -centerSlot || offset > data.maxOffset) {
          button.hidden = true;
          return;
        }
        button.hidden = false;
        const { entry, moment } = entryForOffset(offset);
        if (button.dataset.offset !== String(offset)) {
          button.dataset.offset = String(offset);
          button.querySelector("strong").setText(String(moment.date()));
          button.querySelector("span").setText(formatDate(moment, "month"));
          button.setAttribute("aria-label", `${formatDate(moment)}${entry ? t("\uFF0C\u6709\u65E5\u8BB0") : ""}`);
        }
        button.toggleClass("has-note", Boolean(entry));
        button.toggleClass("is-future", offset < 0);
        button.toggleClass("is-selected", offset === Math.round(value));
        button.setAttribute("aria-selected", String(offset === Math.round(value)));
        const x = distance2 * dayWidth;
        const y = Math.pow(Math.abs(distance2), 1.5) * 2.05;
        const rotation = distance2 * 5.1;
        const opacity = Math.max(0.12, 1 - Math.abs(distance2) * 0.13);
        const blur = Math.min(Math.abs(distance2) * 0.46, 2.8);
        const focus = Math.exp(-Math.pow(distance2 * 0.88, 2));
        const tick = button.querySelector(".ad-life-dial-tick");
        tick.style.height = `${(7 + focus * 25).toFixed(2)}px`;
        tick.style.opacity = String(0.22 + focus * 0.78);
        tick.style.filter = `blur(${Math.min(Math.abs(distance2) * 0.7, 2.8).toFixed(2)}px)`;
        tick.style.transform = `translateX(-50%) rotate(${(distance2 * 3.2).toFixed(2)}deg)`;
        button.style.transform = `translate(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px)) rotate(${rotation.toFixed(2)}deg)`;
        button.style.opacity = String(opacity);
        button.style.filter = `blur(${blur.toFixed(2)}px)`;
      });
    };
    const runFrame = (now) => {
      const delta = Math.min((now - lastFrame) / 1e3, 0.05);
      lastFrame = now;
      const smoothing = 1 - Math.exp(-delta / 0.16);
      position += (target - position) * smoothing;
      const settled = Math.abs(target - position) < 1e-3;
      if (settled) position = target;
      layoutDays(position);
      updateSelected(position);
      this.lifeWheelFrame = settled ? 0 : window.requestAnimationFrame(runFrame);
    };
    const startLoop = () => {
      window.cancelAnimationFrame(this.lifeWheelFrame);
      lastFrame = performance.now();
      this.lifeWheelFrame = window.requestAnimationFrame(runFrame);
    };
    const applyTarget = (value, snap = false) => {
      wheel.removeClass("is-returning");
      returnButton.removeClass("is-returning");
      if (!snap && value < 0) target = Math.max(-0.42, value * 0.18);
      else target = clamp(snap ? Math.round(value) : value);
      startLoop();
    };
    const returnToToday = () => {
      const startPosition = Math.max(0, position);
      if (startPosition < 1e-3) return;
      window.cancelAnimationFrame(this.lifeWheelFrame);
      window.clearTimeout(this.lifeWheelTimer);
      target = 0;
      const startedAt = performance.now();
      const duration = Math.min(1650, 760 + Math.log1p(startPosition) * 115);
      wheel.addClass("is-returning");
      returnButton.addClass("is-returning");
      const returnFrame = (now) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        position = startPosition * (1 - eased);
        layoutDays(position);
        updateSelected(position);
        if (progress < 1) {
          this.lifeWheelFrame = window.requestAnimationFrame(returnFrame);
          return;
        }
        position = 0;
        target = 0;
        layoutDays(0);
        updateSelected(0, false);
        wheel.removeClass("is-returning");
        returnButton.removeClass("is-returning");
        this.lifeWheelFrame = 0;
      };
      this.lifeWheelFrame = window.requestAnimationFrame(returnFrame);
    };
    returnButton.addEventListener("click", returnToToday);
    const todayMoment = window.moment().startOf("day");
    const minimumMoment = todayMoment.clone().subtract(data.maxOffset, "days");
    let pickerMoment = todayMoment.clone();
    const positionCalendar = () => {
      if (!calendarLayer.hasClass("is-open")) return;
      const viewRect = this.contentEl.getBoundingClientRect();
      const viewportWidth = Number(window.innerWidth) || document.documentElement.clientWidth || viewRect.right;
      const viewportHeight = Number(window.innerHeight) || document.documentElement.clientHeight || viewRect.bottom;
      const margin = 12;
      const gap = 8;
      const safeLeft = Math.max(margin, viewRect.left + margin);
      const safeTop = Math.max(margin, viewRect.top + margin);
      const safeRight = Math.min(viewportWidth - margin, viewRect.right - margin);
      const safeBottom = Math.min(viewportHeight - margin, viewRect.bottom - margin);
      const availableWidth = Math.max(1, safeRight - safeLeft);
      const availableHeight = Math.max(1, safeBottom - safeTop);
      const calendarWidth = calendar.offsetWidth || 300;
      const calendarHeight = calendar.offsetHeight || calendar.scrollHeight || 320;
      const scale5 = Math.min(1, availableWidth / calendarWidth, availableHeight / calendarHeight);
      const scaledWidth = calendarWidth * scale5;
      const scaledHeight = calendarHeight * scale5;
      const triggerRect = calendarJumpButton.getBoundingClientRect();
      let left = triggerRect.right - scaledWidth;
      let top = triggerRect.bottom + gap;
      if (top + scaledHeight > safeBottom) {
        const above = triggerRect.top - gap - scaledHeight;
        top = above >= safeTop ? above : safeTop + Math.max(0, (availableHeight - scaledHeight) / 2);
      }
      left = Math.max(safeLeft, Math.min(left, safeRight - scaledWidth));
      top = Math.max(safeTop, Math.min(top, safeBottom - scaledHeight));
      calendarLayer.style.left = `${Math.round(left)}px`;
      calendarLayer.style.top = `${Math.round(top)}px`;
      calendarLayer.style.setProperty("--ad-calendar-scale", String(scale5));
    };
    this.calendarViewportHandler = positionCalendar;
    window.addEventListener?.("resize", positionCalendar, { passive: true });
    this.contentEl.addEventListener("scroll", positionCalendar, { passive: true });
    if (typeof ResizeObserver === "function") {
      this.calendarResizeObserver = new ResizeObserver(positionCalendar);
      this.calendarResizeObserver.observe(this.contentEl);
    }
    const closeCalendar = () => {
      calendarLayer.removeClass("is-open");
      calendar.removeClass("is-open");
      calendar.setAttribute("aria-hidden", "true");
      dateTrigger.setAttribute("aria-expanded", "false");
      calendarJumpButton.setAttribute("aria-expanded", "false");
      if (this.calendarOutsideHandler) document.removeEventListener("pointerdown", this.calendarOutsideHandler, true);
      this.calendarOutsideHandler = null;
    };
    const selectCalendarDate = (moment) => {
      pickerMoment = moment.clone().startOf("day");
      const offset = todayMoment.diff(pickerMoment, "days");
      applyTarget(offset, true);
      closeCalendar();
    };
    const renderCalendar = () => {
      calendar.empty();
      const calendarHead = el(calendar, "header", "ad-life-calendar-head");
      const previous = el(calendarHead, "button", "ad-life-calendar-nav");
      setIcon(previous, "chevron-left");
      previous.setAttribute("aria-label", t("\u4E0A\u4E00\u6708"));
      const selects = el(calendarHead, "div", "ad-life-calendar-selects");
      const yearSelect = el(selects, "select");
      yearSelect.setAttribute("aria-label", t("\u5E74\u4EFD"));
      for (let year = todayMoment.year(); year >= minimumMoment.year(); year -= 1) {
        const option = yearSelect.createEl("option", { text: formatDate(new Date(year, 0, 1), "year") });
        option.value = String(year);
        option.selected = year === pickerMoment.year();
      }
      const monthSelect = el(selects, "select");
      monthSelect.setAttribute("aria-label", t("\u6708\u4EFD"));
      for (let month = 0; month < 12; month += 1) {
        const option = monthSelect.createEl("option", { text: formatDate(new Date(2024, month, 1), "month") });
        option.value = String(month);
        option.selected = month === pickerMoment.month();
      }
      const next = el(calendarHead, "button", "ad-life-calendar-nav");
      setIcon(next, "chevron-right");
      next.setAttribute("aria-label", t("\u4E0B\u4E00\u6708"));
      const weekdays = el(calendar, "div", "ad-life-calendar-weekdays");
      weekdayNames().forEach((day) => el(weekdays, "span", "", day));
      const days = el(calendar, "div", "ad-life-calendar-days");
      const start = pickerMoment.clone().startOf("month").startOf("isoWeek");
      for (let index = 0; index < 42; index += 1) {
        const dayMoment = start.clone().add(index, "days");
        const disabled = dayMoment.isAfter(todayMoment, "day") || dayMoment.isBefore(minimumMoment, "day");
        const button = el(days, "button", "ad-life-calendar-day", String(dayMoment.date()));
        button.setAttribute("aria-label", formatDate(dayMoment));
        button.toggleClass("is-outside", dayMoment.month() !== pickerMoment.month());
        button.toggleClass("is-selected", dayMoment.isSame(pickerMoment, "day"));
        button.toggleClass("has-note", Boolean(data.noteDays.get(dayMoment.format("YYYY-MM-DD"))));
        button.disabled = disabled;
        if (!disabled) button.addEventListener("click", () => selectCalendarDate(dayMoment));
      }
      const changeMonth = (delta) => {
        const candidate = pickerMoment.clone().add(delta, "month").startOf("month");
        if (candidate.isAfter(todayMoment, "month") || candidate.isBefore(minimumMoment, "month")) return;
        pickerMoment = candidate;
        renderCalendar();
      };
      previous.addEventListener("click", () => changeMonth(-1));
      next.addEventListener("click", () => changeMonth(1));
      yearSelect.addEventListener("change", () => {
        pickerMoment.date(1).year(Number(yearSelect.value));
        if (pickerMoment.isAfter(todayMoment, "day")) pickerMoment = todayMoment.clone();
        if (pickerMoment.isBefore(minimumMoment, "day")) pickerMoment = minimumMoment.clone();
        renderCalendar();
      });
      monthSelect.addEventListener("change", () => {
        pickerMoment.date(1).month(Number(monthSelect.value));
        if (pickerMoment.isAfter(todayMoment, "day")) pickerMoment = todayMoment.clone();
        if (pickerMoment.isBefore(minimumMoment, "day")) pickerMoment = minimumMoment.clone();
        renderCalendar();
      });
      window.requestAnimationFrame(positionCalendar);
    };
    dateTrigger.addEventListener("click", (event) => {
      event.stopPropagation();
      if (calendar.hasClass("is-open")) {
        closeCalendar();
        return;
      }
      pickerMoment = entryForOffset(selectedOffset).moment.clone();
      renderCalendar();
      calendarLayer.addClass("is-open");
      calendar.addClass("is-open");
      calendar.setAttribute("aria-hidden", "false");
      dateTrigger.setAttribute("aria-expanded", "true");
      calendarJumpButton.setAttribute("aria-expanded", "true");
      window.requestAnimationFrame(positionCalendar);
      this.calendarOutsideHandler = (outsideEvent) => {
        if (calendar.contains(outsideEvent.target) || dateTrigger.contains(outsideEvent.target) || calendarJumpButton.contains(outsideEvent.target)) return;
        closeCalendar();
      };
      window.setTimeout(() => {
        if (this.calendarOutsideHandler) document.addEventListener("pointerdown", this.calendarOutsideHandler, true);
      }, 0);
    });
    dateTrigger.addEventListener("pointerdown", (event) => event.stopPropagation());
    returnButton.addEventListener("pointerdown", (event) => event.stopPropagation());
    calendarJumpButton.addEventListener("pointerdown", (event) => event.stopPropagation());
    calendarJumpButton.addEventListener("click", (event) => {
      event.stopPropagation();
      dateTrigger.click();
    });
    slots.forEach((button) => {
      button.addEventListener("click", () => {
        if (dragMoved) return;
        const offset = Number(button.dataset.offset);
        if (!Number.isFinite(offset)) return;
        if (offset < 0) {
          applyTarget(-0.36, false);
          window.clearTimeout(this.lifeWheelTimer);
          this.lifeWheelTimer = window.setTimeout(() => applyTarget(0, true), 150);
          return;
        }
        const { entry } = entryForOffset(offset);
        if (offset === selectedOffset && entry) this.plugin.openFile(entry.file);
        else applyTarget(offset, true);
      });
    });
    wheel.addEventListener("wheel", (event) => {
      event.preventDefault();
      const delta = event.deltaMode === 1 ? event.deltaY * 24 : event.deltaY;
      const step = Math.max(-1, Math.min(1, delta / dayWidth));
      applyTarget(target + step, false);
      window.clearTimeout(this.lifeWheelTimer);
      this.lifeWheelTimer = window.setTimeout(() => applyTarget(target, true), 140);
    }, { passive: false });
    wheel.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, start: target };
      dragMoved = false;
      wheel.addClass("is-dragging");
    });
    wheel.addEventListener("pointermove", (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const delta = event.clientX - drag.x;
      if (!dragMoved && Math.abs(delta) > 4) {
        dragMoved = true;
        wheel.setPointerCapture?.(event.pointerId);
      }
      if (dragMoved) applyTarget(drag.start - delta / dayWidth, false);
    });
    const finishDrag = (event) => {
      if (!drag) return;
      drag = null;
      wheel.removeClass("is-dragging");
      if (wheel.hasPointerCapture?.(event.pointerId)) wheel.releasePointerCapture(event.pointerId);
      if (dragMoved) applyTarget(target, true);
      window.setTimeout(() => {
        dragMoved = false;
      }, 0);
    };
    wheel.addEventListener("pointerup", finishDrag);
    wheel.addEventListener("pointercancel", finishDrag);
    wheel.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Enter", " "].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "Enter" || event.key === " ") {
        const { entry } = entryForOffset(selectedOffset);
        if (entry) this.plugin.openFile(entry.file);
        return;
      }
      applyTarget(Math.round(target) + (event.key === "ArrowLeft" ? 1 : -1), true);
    });
    updateSelected(0, false);
    layoutDays(0);
  }
  renderHeatmap(parent, data) {
    const { panel, head, body } = this.panel(parent, settingText(this.plugin.settings, "heatmapTitle"), "ad-heatmap-panel");
    panel.id = "alex-desk-heatmap";
    const mobile = Platform?.isMobile;
    if (!mobile) {
      el(head, "span", "ad-heatmap-range", t("\u8FD1 {0} \u5929", data.heatmap.days.length));
      const stats = el(body, "div", "ad-heatmap-stats");
      [
        [compactNumber(data.heatmap.totalCharacters), t("\u8FD1{0}\u5468\u65E5\u8BB0\u5B57\u6570", data.heatmap.weeks)],
        [String(data.heatmap.activeDays), t("\u8FD1{0}\u5468\u5199\u4F5C\u65E5", data.heatmap.weeks)],
        [compactNumber(data.heatmap.averageCharacters), t("\u6D3B\u8DC3\u65E5\u5747\u5B57\u6570")]
      ].forEach(([value, label]) => {
        const item = el(stats, "div");
        el(item, "strong", "", value);
        el(item, "span", "", label);
      });
    }
    const plot = mobile ? el(body, "div", "ad-heatmap-plot") : body;
    const chart = el(plot, "div", "ad-heatmap-chart");
    const monthRow = el(chart, "div", "ad-heatmap-months");
    monthRow.style.setProperty("--weeks", String(data.heatmap.weeks));
    data.heatmap.monthLabels.forEach((item) => {
      const label = el(monthRow, "span", "", item.label);
      label.style.gridColumn = String(item.column + 1);
    });
    const weekdayLabels = el(mobile ? plot : chart, "div", "ad-heatmap-weekdays");
    const names = weekdayNames();
    const rows = mobile ? [0, 1, 2, 3, 4, 5, 6] : [0, 2, 4];
    rows.forEach((index) => {
      const label = el(weekdayLabels, "span", "", names[index]);
      label.style.gridRow = String(index + 1);
    });
    const grid = el(chart, "div", "ad-heatmap-grid");
    grid.style.setProperty("--weeks", String(data.heatmap.weeks));
    const tip = el(panel, "div", "ad-heat-tip");
    tip.setAttribute("popover", "manual");
    tip.setAttribute("aria-hidden", "true");
    let activeCell = null;
    let lastTap = null;
    const dismissOutside = (event) => {
      if (event.target !== activeCell) hideTip();
    };
    const hideTip = () => {
      this.contentEl.removeEventListener("scroll", hideTip, true);
      panel.ownerDocument.removeEventListener("pointerdown", dismissOutside, true);
      activeCell?.removeClass("is-inspected");
      activeCell = null;
      lastTap = null;
      tip.hidePopover?.();
      tip.hidden = true;
      this.dismissHeatTip = null;
    };
    tip.hidden = true;
    data.heatmap.days.forEach((day) => {
      const cell = el(grid, "button", `ad-heat-cell heat-${heatLevel(day.characters)}`);
      if (day.isToday) cell.addClass("is-today");
      const label = t("{0}\uFF0C{1} \u5B57", day.label, formatNumber(day.characters));
      cell.setAttribute("aria-label", label);
      const showTip = () => {
        if (activeCell && activeCell !== cell) hideTip();
        activeCell = cell;
        if (mobile) {
          cell.addClass("is-inspected");
          panel.ownerDocument.addEventListener("pointerdown", dismissOutside, true);
        }
        this.dismissHeatTip = hideTip;
        tip.textContent = label;
        tip.hidden = false;
        tip.showPopover?.();
        this.contentEl.addEventListener("scroll", hideTip, true);
        const rect = cell.getBoundingClientRect();
        const width = cell.ownerDocument.documentElement.clientWidth;
        const centered = rect.left + (rect.width - tip.offsetWidth) / 2;
        const left = Math.max(6, Math.min(centered, width - tip.offsetWidth - 6));
        const above = rect.top - tip.offsetHeight - 7;
        tip.style.left = left + "px";
        const header = mobile ? panel.closest(".workspace-leaf-content")?.querySelector(".view-header") : null;
        const safeTop = header ? header.getBoundingClientRect().bottom + 4 : 4;
        tip.style.top = (above < safeTop ? rect.bottom + 7 : above) + "px";
      };
      const openDay = () => {
        hideTip();
        if (day.dailyFile) this.plugin.openFile(day.dailyFile);
        else if (day.isToday) this.plugin.openToday();
      };
      if (mobile) {
        cell.addEventListener("click", (event) => {
          if (activeCell === cell && lastTap !== null && event.timeStamp - lastTap <= 350) {
            openDay();
            return;
          }
          showTip();
          lastTap = event.timeStamp;
        });
      } else {
        cell.addEventListener("mouseenter", showTip);
        cell.addEventListener("mouseleave", hideTip);
        cell.addEventListener("focus", showTip);
        cell.addEventListener("click", openDay);
      }
      cell.addEventListener("blur", hideTip);
      cell.addEventListener("keydown", (event) => {
        if (event.key === "Escape") hideTip();
      });
    });
    if (mobile) el(body, "small", "ad-heat-hint", language() === "zh" ? "\u8F7B\u70B9\u67E5\u770B\u5B57\u6570\uFF0C\u53CC\u51FB\u6253\u5F00\u65E5\u8BB0" : "Tap for details \xB7 Double-tap to open");
    const legend = el(body, "div", "ad-heat-legend");
    el(legend, "span", "", t("\u5C11"));
    for (let level = 1; level <= 4; level += 1) el(legend, "i", `heat-${level}`);
    el(legend, "span", "", t("\u591A"));
    const best = el(legend, "button", "ad-best-day");
    el(best, "span", "", t("\u5355\u65E5\u65E5\u8BB0\u6700\u9AD8 {0} \u5B57", compactNumber(data.heatmap.bestDay.characters)));
    if (data.heatmap.bestDay.dailyFile) {
      best.setAttribute("aria-label", t("\u6253\u5F00 {0}", data.heatmap.bestDay.dailyFile.basename));
      const preview = el(best, "span", "ad-best-preview");
      el(preview, "strong", "", data.heatmap.bestDay.label);
      best.addEventListener("click", () => this.plugin.openFile(data.heatmap.bestDay.dailyFile));
    } else {
      best.disabled = true;
    }
  }
  renderTaskQueue(parent, taskData) {
    const pending = taskData?.pending || [];
    const completed = taskData?.completed || [];
    const section = el(parent, "section", "ad-task-queue");
    const head = el(section, "header", "ad-subsection-title");
    const heading = el(head, "span", "ad-task-heading");
    el(heading, "strong", "", t("\u5F85\u529E\u62FE\u53D6"));
    el(head, "i");
    el(head, "small", "ad-task-queue-count", t("\u6563\u843D\u5728 {0} \u7BC7\u7B14\u8BB0\u4E2D", taskData?.sourceCount || 0));
    const done = taskData?.completedTotal || 0;
    const total = pending.length + done;
    const filters = el(section, "div", "ad-task-filters");
    const pendingFilter = el(filters, "button", "is-active", t("\u5F85\u5B8C\u6210 {0}", pending.length));
    const completedFilter = el(filters, "button", "", t("\u6700\u8FD1\u5B8C\u6210 {0}", completed.length));
    const list = el(section, "div", "ad-task-queue-list");
    const renderTask = (task) => {
      const row = el(list, "div", `ad-task-queue-item ${task.completed ? "is-completed" : ""}`);
      const checkbox = el(row, "input", "ad-task-checkbox");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.setAttribute("aria-label", task.completed ? t("\u6062\u590D\u5F85\u529E\uFF1A{0}", plainText(task.text)) : t("\u5B8C\u6210\u5F85\u529E\uFF1A{0}", plainText(task.text)));
      checkbox.addEventListener("change", async (event) => {
        event.stopPropagation();
        checkbox.disabled = true;
        try {
          const shouldCelebrate = !task.completed && checkbox.checked;
          const checkboxBounds = checkbox.getBoundingClientRect();
          await this.plugin.toggleTask(task);
          if (shouldCelebrate) this.finishCheck(checkboxBounds);
          else this.playDeskSound("tab");
        } catch (error) {
          console.error("[Daily Desk] Task update failed", error);
          checkbox.checked = task.completed;
          checkbox.disabled = false;
          new Notice(t("\u5F85\u529E\u72B6\u6001\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u6253\u5F00\u539F\u7B14\u8BB0\u68C0\u67E5\u3002"));
        }
      });
      const copy6 = el(row, "div", "ad-task-copy");
      copy6.tabIndex = 0;
      copy6.setAttribute("role", "button");
      copy6.setAttribute("aria-label", t("\u6253\u5F00 {0}", task.file.basename));
      const markdown = el(copy6, "div", "ad-task-markdown");
      MarkdownRenderer.render(this.app, withoutMarkdownImages(task.text), markdown, task.file.path, this).then(() => clampRenderedText(markdown, 32)).catch((error) => {
        console.error("[Daily Desk] Task Markdown rendering failed", error);
        markdown.setText(excerpt(task.text, 32));
      });
      el(copy6, "small", "", task.file.basename);
      const arrow = el(row, "b");
      setIcon(arrow, "arrow-up-right");
      const openTask = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.plugin.openFile(task.file);
      };
      copy6.addEventListener("click", openTask);
      copy6.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") openTask(event);
      });
    };
    const renderList = (mode) => {
      list.empty();
      pendingFilter.toggleClass("is-active", mode === "pending");
      completedFilter.toggleClass("is-active", mode === "completed");
      pendingFilter.setAttribute("aria-pressed", String(mode === "pending"));
      completedFilter.setAttribute("aria-pressed", String(mode === "completed"));
      const tasks = mode === "pending" ? pending : completed;
      if (!tasks.length) {
        const empty = el(list, "div", "ad-task-queue-empty");
        const mark = el(empty, "i");
        setIcon(mark, mode === "pending" ? "check-check" : "history");
        el(empty, "span", "", mode === "pending" ? t("\u5F53\u524D\u6CA1\u6709\u6563\u843D\u7684\u672A\u5B8C\u6210\u4E8B\u9879") : t("\u8FD8\u6CA1\u6709\u6700\u8FD1\u5B8C\u6210\u7684\u4E8B\u9879"));
        return;
      }
      tasks.forEach(renderTask);
    };
    const selectFilter = (mode) => {
      const target = mode === "pending" ? pendingFilter : completedFilter;
      if (target.classList.contains("is-active")) return;
      renderList(mode);
      this.playDeskSound("tab");
      this.deskMotion(list, [{ opacity: 0.55, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }]);
    };
    pendingFilter.addEventListener("click", () => selectFilter("pending"));
    completedFilter.addEventListener("click", () => selectFilter("completed"));
    renderList(pending.length ? "pending" : "completed");
    const tail = el(section, "div", "ad-task-tail");
    el(tail, "span", "", "\u2767");
    el(tail, "span", "", language() === "zh" ? "\u5DF2\u5B8C\u6210 " + done + " / " + total : done + " / " + total + " done");
  }
  // Short, offline foley. One shared context per view, closed by onClose.
  playDeskSound(kind) {
    if (this.deskClosed) return;
    const settings = this.plugin.settings;
    const level = Number(settings.rediscoverySoundVolume ?? 0.22);
    if (settings.rediscoverySoundEnabled === false || !Number.isFinite(level) || level <= 0) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    const time = performance.now();
    if (time - (this.lastDeskSound ?? -Infinity) < 65) return;
    this.lastDeskSound = time;
    try {
      if (!this.wheelAudioContext || this.wheelAudioContext.state === "closed") {
        this.wheelAudioContext = new Audio();
      }
      const context = this.wheelAudioContext;
      if (context.state === "suspended") context.resume().catch(() => {
      });
      const volume = Math.min(0.6, level);
      const sounds = {
        paper: [[0, 0.15, 730, 3150, 0.19], [0.082, 0.14, 2100, 480, 0.14]],
        pen: [[0, 0.061, 3600, 2300, 0.17], [0.074, 0.092, 1950, 3200, 0.14]],
        stamp: [[0, 0.085, 480, 165, 0.68], [0.018, 0.054, 2700, 850, 0.19]],
        tick: [[0, 0.026, 1740, 660, 0.32]],
        tab: [[0, 0.049, 1200, 480, 0.29], [0.034, 0.035, 2090, 1100, 0.1]]
      };
      for (const [delay, duration, from, to, peak] of sounds[kind]) {
        const start = context.currentTime + delay;
        const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
        const noise = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const gain = context.createGain();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(from, start);
        filter.frequency.exponentialRampToValueAtTime(to, start + duration);
        filter.Q.value = kind === "tick" ? 2 : 0.65;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(peak * volume, start + (kind === "paper" ? 0.038 : 4e-3));
        gain.gain.exponentialRampToValueAtTime(1e-5, start + duration);
        noise.buffer = buffer;
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);
        noise.start(start);
      }
    } catch {
    }
  }
  playWheelTick() {
    this.playDeskSound("tick");
  }
  deskMotion(node, frames, duration = 245) {
    if (!node?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.animate(frames, { duration, easing: "cubic-bezier(.2,.7,.25,1)" });
  }
  finishCheck(bounds) {
    if (!this.contentEl.isConnected) return;
    this.playDeskSound("stamp");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stamp = el(document.body, "div", "ad-ink-check", "\u2713");
    stamp.setAttribute("aria-hidden", "true");
    stamp.style.left = bounds.left + bounds.width / 2 + "px";
    stamp.style.top = bounds.top + bounds.height / 2 + "px";
    stamp.addEventListener("animationend", () => stamp.remove(), { once: true });
    window.setTimeout(() => stamp.remove(), 700);
  }
  async renderMarkdownExcerpt(container, markdown, sourcePath) {
    const cleaned = String(markdown || "").replace(/^---[\s\S]*?---\s*/m, "").replace(/^#\s+\d{4}年\d{1,2}月\d{1,2}日\s*$/m, "").replace(/^#\s+\d{4}-\d{2}-\d{2}\s*$/m, "").trim();
    if (!cleaned) {
      el(container, "p", "", t("\u4ECA\u5929\u5DF2\u7ECF\u7559\u4E0B\u4E86\u4E00\u4E9B\u6587\u5B57\u3002"));
      return;
    }
    try {
      await MarkdownRenderer.render(this.app, cleaned, container, sourcePath, this);
    } catch (error) {
      console.error("[Daily Desk] Markdown rendering failed", error);
      container.setText(plainText(markdown));
    }
  }
};
function coverPaths(vault, value) {
  return String(value || "").split(/\r?\n/).flatMap((line) => line.includes(",") && !vault.getAbstractFileByPath(normalizePath(line.trim())) ? line.split(",") : [line]).map((path) => path.trim()).filter(Boolean).map((path) => normalizePath(path));
}
function imageFolder(app, files) {
  const configured = app.vault.getConfig?.("attachmentFolderPath") || "/";
  if (configured === "/") {
    const hasRootImage = files.some((file) => !file.path.includes("/"));
    return !hasRootImage && files.some((file) => file.path.startsWith("Image/")) ? "Image" : "";
  }
  if (configured === "." || configured.startsWith("./")) {
    const parent = app.workspace.getActiveFile()?.parent?.path;
    if (!parent) return "";
    return [parent === "/" ? "" : parent, configured.slice(2)].filter(Boolean).join("/");
  }
  return normalizePath(configured).replace(/^\/|\/$/g, "");
}
function openImagePicker(app, multiple, initial, save) {
  const vault = app.vault;
  const files = vault.getFiles().filter((file) => /^(png|jpe?g|gif|webp|bmp|avif|svg)$/i.test(file.extension)).sort((a, b) => b.stat.mtime - a.stat.mtime || a.path.localeCompare(b.path));
  const byPath = new Map(files.map((file) => [file.path, file]));
  const selected = new Set(initial);
  const preferred = imageFolder(app, files);
  const modal = new Modal(app);
  modal.modalEl.addClass("ad-media-modal");
  modal.setTitle(multiple ? t("\u9009\u62E9\u5C01\u9762\u56FE\u7247") : t("\u9009\u62E9\u5934\u50CF"));
  const root = modal.contentEl;
  root.addClass("ad-media-picker");
  const folder = el(root, "select", "dropdown");
  folder.setAttribute("aria-label", t("\u56FE\u7247\u6587\u4EF6\u5939"));
  const folders = /* @__PURE__ */ new Set();
  for (const file of files) {
    let path = file.path;
    while (path.includes("/")) {
      path = path.slice(0, path.lastIndexOf("/"));
      if (folders.has(path)) break;
      folders.add(path);
    }
  }
  const option = (value, name) => {
    const item = el(folder, "option", "", name);
    item.value = value;
    if (value === preferred) item.selected = true;
  };
  if (preferred) folders.add(preferred);
  option("", t("\u5168\u90E8\u56FE\u7247"));
  for (const path of [...folders].sort((a, b) => a.localeCompare(b))) option(path, path);
  const search = el(root, "input");
  search.type = "search";
  search.placeholder = t("\u641C\u7D22\u56FE\u7247\u540D\u6216\u8DEF\u5F84");
  search.setAttribute("aria-label", search.placeholder);
  const chosen = el(root, "div", "ad-media-chosen");
  const grid = el(root, "div", "ad-media-grid");
  const actions = el(root, "div", "ad-media-actions");
  const cancel = el(actions, "button", "", t("\u53D6\u6D88"));
  const apply = el(actions, "button", "mod-cta", t("\u786E\u5B9A"));
  const cards = /* @__PURE__ */ new Map();
  const thumbnail = (parent, file) => {
    const img = el(parent, "img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = "";
    img.src = vault.getResourcePath(file);
  };
  const updateSelection = () => {
    chosen.empty();
    chosen.hidden = !selected.size;
    for (const path of selected) {
      const file = byPath.get(path);
      const remove = el(chosen, "button", "ad-media-remove");
      remove.setAttribute("aria-label", t("\u79FB\u9664 {0}", path));
      remove.title = path;
      if (file) thumbnail(remove, file);
      el(remove, "span", "", path.split("/").pop());
      setIcon(el(remove, "i"), "x");
      remove.addEventListener("click", () => {
        selected.delete(path);
        updateSelection();
      });
    }
    chosen.scrollLeft = chosen.scrollWidth;
    for (const [path, button] of cards) {
      button.setAttribute("aria-pressed", String(selected.has(path)));
    }
    apply.setText(multiple ? t("\u786E\u5B9A\uFF08{0}\uFF09", selected.size) : t("\u786E\u5B9A"));
  };
  const renderFiles = () => {
    grid.empty();
    grid.scrollTop = 0;
    cards.clear();
    const prefix = folder.value ? folder.value + "/" : "";
    const query = search.value.trim().toLowerCase();
    const matches = files.filter((file) => file.path.startsWith(prefix) && file.path.toLowerCase().includes(query));
    if (!matches.length) {
      el(grid, "p", "", t("\u6CA1\u6709\u627E\u5230\u56FE\u7247\uFF0C\u8BF7\u5207\u6362\u6587\u4EF6\u5939\u6216\u66F4\u6539\u641C\u7D22\u8BCD\u3002"));
      return;
    }
    let next = 0;
    const appendBatch = () => {
      const batch = matches.slice(next, next + 48);
      next += batch.length;
      for (const file of batch) {
        const button = el(grid, "button", "ad-media-tile");
        button.title = file.path;
        button.setAttribute("aria-label", file.path);
        button.setAttribute("aria-pressed", String(selected.has(file.path)));
        thumbnail(button, file);
        el(button, "span", "", file.name);
        button.addEventListener("click", () => {
          if (selected.has(file.path)) selected.delete(file.path);
          else {
            if (!multiple) selected.clear();
            selected.add(file.path);
          }
          updateSelection();
        });
        cards.set(file.path, button);
      }
      if (next < matches.length) {
        const more = el(grid, "button", "ad-media-more", t("\u663E\u793A\u66F4\u591A\u56FE\u7247"));
        more.addEventListener("click", () => {
          more.remove();
          appendBatch();
        });
      }
    };
    appendBatch();
  };
  folder.addEventListener("change", renderFiles);
  search.addEventListener("input", renderFiles);
  cancel.addEventListener("click", () => modal.close());
  apply.addEventListener("click", async () => {
    apply.disabled = true;
    try {
      await save([...selected]);
      modal.close();
    } catch (error) {
      apply.disabled = false;
      new Notice(t("\u56FE\u7247\u8BBE\u7F6E\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"));
      console.error("[Daily Desk] Failed to save image selection", error);
    }
  });
  modal.onClose = () => root.empty();
  modal.open();
  updateSelection();
  renderFiles();
}
var AlexDeskSettingTab = class extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.addClass("alex-desk-settings");
    containerEl.setAttribute("lang", locale());
    const mobile = Platform?.isMobile;
    const group = (title) => {
      if (!mobile) return containerEl;
      el(containerEl, "h3", "ad-settings-heading", title);
      return containerEl.createDiv({ cls: "ad-settings-group" });
    };
    const languageInfo = (parent) => new Setting(parent).setName(t("\u754C\u9762\u8BED\u8A00")).setDesc(t("\u81EA\u52A8\u8DDF\u968F Obsidian \u7684\u8BED\u8A00\u8BBE\u7F6E\uFF0C\u91CD\u542F\u540E\u751F\u6548\u3002\u5F53\u524D\u652F\u6301\u7B80\u4F53\u4E2D\u6587\u548C\u82F1\u6587\uFF0C\u5176\u4ED6\u8BED\u8A00\u663E\u793A\u82F1\u6587\u3002"));
    if (mobile) {
      el(containerEl, "p", "ad-settings-hint", t("\u7559\u7A7A\u4F7F\u7528\u968F\u8BED\u8A00\u5207\u6362\u7684\u9ED8\u8BA4\u6587\u6848\uFF1B\u81EA\u5B9A\u4E49\u6587\u5B57\u4FDD\u6301\u539F\u6837\u3002"));
    } else {
      languageInfo(containerEl);
      containerEl.createEl("p", { text: t("\u4E3B\u9875\u53EA\u4FDD\u7559\u9700\u8981\u88AB\u770B\u89C1\u7684\u4FE1\u606F\u3002\u5168\u90E8\u6570\u636E\u5747\u4ECE\u672C\u5730\u4ED3\u5E93\u8BFB\u53D6\u3002") });
    }
    let section = group(t("\u4E2A\u4EBA\u8D44\u6599"));
    this.text(section, t("\u79F0\u547C"), t("\u663E\u793A\u5728\u4E3B\u9875\u95EE\u5019\u4E2D\u3002"), "displayName");
    new Setting(section).setName(t("\u5934\u50CF")).setDesc(this.plugin.settings.avatarPath?.split("/").pop() || t("\u5C1A\u672A\u9009\u62E9\u5934\u50CF\uFF1B\u7559\u7A7A\u65F6\u663E\u793A\u540D\u5B57\u9996\u5B57\u3002")).addButton((button) => button.setButtonText(t("\u9009\u62E9\u56FE\u7247")).onClick(() => this.chooseImages(false)));
    this.renderAvatarCrop(section);
    section = group(t("\u5C01\u9762\u4E0E\u5916\u89C2"));
    this.text(section, t("\u5C01\u9762\u6587\u6848"), t("\u663E\u793A\u5728\u6A2A\u5E45\u5E95\u90E8\u3002"), "heroCaption");
    const covers = coverPaths(this.app.vault, this.plugin.settings.heroImages);
    new Setting(section).setName(t("\u5C01\u9762\u56FE\u7247")).setDesc(covers.length ? t("\u5DF2\u9009 {0} \u5F20\uFF0C\u6309\u9009\u62E9\u987A\u5E8F\u8F6E\u64AD\u3002", covers.length) : t("\u53EF\u4ECE\u4ED3\u5E93\u4E2D\u9009\u62E9\u591A\u5F20\u56FE\u7247\u3002")).addButton((button) => button.setButtonText(t("\u9009\u62E9\u5C01\u9762\u56FE\u7247")).onClick(() => this.chooseImages(true)));
    new Setting(section).setName(t("\u81EA\u52A8\u8F6E\u64AD")).addToggle((toggle) => toggle.setValue(this.plugin.settings.carouselEnabled).onChange(async (value) => {
      this.plugin.settings.carouselEnabled = value;
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    }));
    new Setting(section).setName(t("\u8F6E\u64AD\u95F4\u9694")).setDesc(t("3\u201330 \u79D2\u3002")).addSlider((slider) => slider.setLimits(3, 30, 1).setDynamicTooltip().setValue(Number(this.plugin.settings.carouselSeconds) || 8).onChange(async (value) => {
      this.plugin.settings.carouselSeconds = value;
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    }));
    new Setting(section).setName(t("\u5C01\u9762\u81EA\u7136\u6E38\u79FB")).setDesc(t("\u56FE\u7247\u4EC5\u505A\u7F13\u6162\u7684\u4E0A\u4E0B\u53D6\u666F\uFF0C\u4E0D\u518D\u81EA\u52A8\u653E\u5927\u7F29\u5C0F\u3002\u624B\u52A8\u62D6\u52A8\u540E\u4F1A\u8BB0\u4F4F\u8BE5\u56FE\u7247\u7684\u4F4D\u7F6E\u3002")).addToggle((toggle) => toggle.setValue(this.plugin.settings.heroAutoPan !== false).onChange(async (value) => {
      this.plugin.settings.heroAutoPan = value;
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    }));
    new Setting(section).setName(t("\u91CD\u7F6E\u5C01\u9762\u53D6\u666F")).setDesc(t("\u6E05\u9664\u6240\u6709\u56FE\u7247\u7684\u624B\u52A8\u4E0A\u4E0B\u4F4D\u7F6E\uFF0C\u6062\u590D\u81EA\u7136\u6E38\u79FB\u3002")).addButton((button) => button.setButtonText(t("\u6062\u590D\u9ED8\u8BA4")).onClick(async () => {
      this.plugin.settings.heroImagePositions = {};
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
      new Notice(t("\u5C01\u9762\u53D6\u666F\u4F4D\u7F6E\u5DF2\u91CD\u7F6E\u3002"));
    }));
    if (!Platform?.isMobile) {
      new Setting(section).setName(t("\u7CFB\u7EDF\u97F3\u9891\u9891\u8C31")).setDesc(t("\u5728\u6A2A\u5E45\u5E95\u90E8\u663E\u793A\u968F\u7CFB\u7EDF\u58F0\u97F3\u8DF3\u52A8\u7684\u97F3\u8C31\u3002Windows \u76F4\u63A5\u8BFB\u53D6\u672C\u673A\u626C\u58F0\u5668\u5CF0\u503C\uFF0C\u4E0D\u9700\u8981\u5C4F\u5E55\u5171\u4EAB\u6743\u9650\u3002")).addToggle((toggle) => toggle.setValue(this.plugin.settings.systemSpectrumEnabled === true).onChange(async (value) => {
        this.plugin.settings.systemSpectrumEnabled = value;
        const connection = value ? this.plugin.startSystemAudioCapture(true) : Promise.resolve(false);
        if (!value) this.plugin.stopSystemAudioCapture();
        await this.plugin.saveSettings();
        if (value) await connection;
        this.plugin.refreshViews();
      })).addButton((button) => button.setButtonText(t("\u91CD\u65B0\u8FDE\u63A5")).onClick(async () => {
        this.plugin.stopSystemAudioCapture();
        const connected = await this.plugin.startSystemAudioCapture(true);
        if (connected) new Notice(t("\u7CFB\u7EDF\u58F0\u97F3\u5DF2\u8FDE\u63A5\uFF0C\u64AD\u653E\u97F3\u4E50\u5373\u53EF\u770B\u5230\u9891\u8C31\u8DF3\u52A8\u3002"));
        this.plugin.refreshViews();
      }));
      new Setting(section).setName(t("\u9891\u8C31\u989C\u8272")).setDesc(t("\u9ED8\u8BA4\u8DDF\u968F\u5F53\u524D\u914D\u8272\u4E3B\u9898\uFF1B\u9009\u62E9\u989C\u8272\u540E\u5C06\u56FA\u5B9A\u4F7F\u7528\u81EA\u5B9A\u4E49\u989C\u8272\u3002")).addColorPicker((picker) => picker.setValue(this.plugin.settings.systemSpectrumColor || "#a85c45").onChange(async (value) => {
        this.plugin.settings.systemSpectrumColor = value;
        await this.plugin.saveSettings();
        this.plugin.refreshViews();
      })).addExtraButton((button) => button.setIcon("rotate-ccw").setTooltip(t("\u6062\u590D\u8DDF\u968F\u4E3B\u9898")).onClick(async () => {
        this.plugin.settings.systemSpectrumColor = "";
        await this.plugin.saveSettings();
        this.plugin.refreshViews();
        this.display();
      }));
      new Setting(section).setName(t("\u9891\u8C31\u6837\u5F0F")).setDesc(t("\u56DB\u79CD\u6837\u5F0F\u5171\u7528\u540C\u4E00\u5B89\u5168\u9AD8\u5EA6\uFF0C\u4E0D\u4F1A\u4E0E\u6A2A\u5E45\u6587\u6848\u91CD\u53E0\u3002")).addDropdown((dropdown) => dropdown.addOption("soft-bars", t("\u67D4\u5149\u97F3\u67F1")).addOption("mirror", t("\u955C\u50CF\u8109\u51B2")).addOption("dots", t("\u5706\u70B9\u58F0\u6CE2")).addOption("blocks", t("\u5206\u6BB5\u5747\u8861\u5668")).setValue(this.plugin.settings.systemSpectrumStyle || "soft-bars").onChange(async (value) => {
        this.plugin.settings.systemSpectrumStyle = value;
        await this.plugin.saveSettings();
        this.plugin.refreshViews();
      }));
      new Setting(section).setName(t("\u97F3\u9891\u54CD\u5E94\u9608\u503C")).setDesc(t("\u6570\u503C\u8D8A\u4F4E\u8D8A\u7075\u654F\u3001\u8DF3\u52A8\u8D8A\u660E\u663E\uFF1B\u6570\u503C\u8D8A\u9AD8\u8D8A\u5E73\u7F13\u3002\u9AD8\u5EA6\u59CB\u7EC8\u9650\u5236\u5728\u9891\u8C31\u533A\u57DF\u5185\u3002")).addSlider((slider) => slider.setLimits(0, 40, 1).setDynamicTooltip().setValue(Number.isFinite(Number(this.plugin.settings.systemSpectrumThreshold)) ? Number(this.plugin.settings.systemSpectrumThreshold) : 12).onChange(async (value) => {
        this.plugin.settings.systemSpectrumThreshold = value;
        await this.plugin.saveSettings();
      }));
    }
    if (!mobile) {
      new Setting(section).setName(t("\u663C\u591C\u6A21\u5F0F")).setDesc(t("\u81EA\u52A8\u6A21\u5F0F\u8DDF\u968F Obsidian\u3002")).addDropdown((dropdown) => dropdown.addOption("auto", t("\u8DDF\u968F Obsidian")).addOption("day", t("\u767D\u5929")).addOption("night", t("\u9ED1\u591C")).setValue(this.plugin.settings.colorMode).onChange(async (value) => {
        this.plugin.settings.colorMode = value;
        await this.plugin.saveSettings();
        this.plugin.refreshViews();
      }));
    }
    section = group(t("\u4E3B\u9875\u4E0E\u7EDF\u8BA1"));
    this.text(section, t("\u6570\u636E\u6A21\u5757\u6807\u9898"), t("\u4F8B\u5982\uFF1A\u77E5\u8BC6\u6982\u89C8\u3001\u5199\u4F5C\u6570\u636E\u3001\u6211\u7684\u6C89\u6DC0\u3002"), "insightsTitle");
    const metrics = new Setting(section).setName(t("\u6570\u636E\u6307\u6807")).setDesc(mobile ? t("\u6309\u663E\u793A\u987A\u5E8F\u586B\u5199\u6307\u6807\u540D\uFF0C\u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\u3002") : t("\u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\uFF1Anotes\uFF08\u7B14\u8BB0\u6570\uFF09\u3001characters\uFF08\u603B\u5B57\u6570\uFF09\u3001monthUpdates\uFF08\u672C\u6708\u66F4\u65B0\uFF09\u3001activeDays\uFF08\u6C89\u6DC0\u5929\u6570\uFF09\u3001todayCharacters\uFF08\u4ECA\u65E5\u5B57\u6570\uFF09\u3001monthCharacters\uFF08\u672C\u6708\u5B57\u6570\uFF09\u3002"));
    const keys = String(this.plugin.settings.insightMetrics || "");
    const editMetrics = (input) => input.setValue(mobile ? keys.replace(/,(?=\S)/g, ", ") : keys).onChange(async (value) => {
      this.plugin.settings.insightMetrics = value.trim();
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    });
    if (mobile) {
      metrics.addTextArea(editMetrics);
      const help = el(section, "details", "ad-metric-help");
      el(help, "summary", "", t("\u67E5\u770B\u53EF\u7528\u6307\u6807"));
      for (const [key, label] of Object.entries(METRIC_LABELS)) {
        const row = el(help, "div");
        el(row, "code", "", key);
        el(row, "span", "", t(label));
      }
    } else {
      metrics.addText(editMetrics);
    }
    this.text(section, t("\u5F53\u4E0B\u6A21\u5757\u6807\u9898"), t("\u4F8B\u5982\uFF1A\u5F53\u4E0B\u3001\u4ECA\u65E5\u8BB0\u5F55\u3001\u6B64\u523B\u3002"), "todayTitle");
    section = group(t("\u4EBA\u751F\u8FDB\u5EA6"));
    this.text(section, t("\u4EBA\u751F\u6A21\u5757\u6807\u9898"), t("\u663E\u793A\u5728\u65E5\u671F\u56DE\u770B\u529F\u80FD\u4E0A\u65B9\uFF0C\u4F8B\u5982\uFF1A\u4EBA\u751F\u8FDB\u5EA6\u3001\u65F6\u95F4\u6F2B\u6E38\u3002"), "lifeProgressTitle");
    this.text(section, t("\u4EBA\u751F\u6A21\u5757\u5706\u5F62\u6807\u8BB0"), t("\u663E\u793A 1\u20132 \u4E2A\u5B57\uFF0C\u4F8B\u5982\uFF1A\u4EBA\u3001\u5FC6\u3001\u6211\u3002"), "lifeProgressMark");
    new Setting(section).setName(t("\u5706\u5F62\u6807\u8BB0\u6587\u5B57\u989C\u8272")).setDesc(t("\u53EA\u6539\u53D8\u5706\u5F62\u6807\u8BB0\u5185\u7684\u6587\u5B57\uFF1B\u70B9\u51FB\u53F3\u4FA7\u91CD\u7F6E\u6309\u94AE\u53EF\u6062\u590D\u8DDF\u968F\u5F53\u524D\u4E3B\u9898\u3002")).addColorPicker((picker) => picker.setValue(this.plugin.settings.lifeProgressMarkColor || "#2f7187").onChange(async (value) => {
      this.plugin.settings.lifeProgressMarkColor = value;
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    })).addExtraButton((button) => button.setIcon("rotate-ccw").setTooltip(t("\u6062\u590D\u8DDF\u968F\u4E3B\u9898")).onClick(async () => {
      this.plugin.settings.lifeProgressMarkColor = "";
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
      this.display();
    }));
    this.text(section, t("\u5706\u5F62\u6807\u8BB0\u5B57\u4F53"), t("\u586B\u5199\u672C\u673A\u5DF2\u5B89\u88C5\u5B57\u4F53\u7684\u540D\u79F0\uFF1B\u9ED8\u8BA4\u4F7F\u7528\u82F9\u65B9\u7C97\u4F53\uFF0C\u7559\u7A7A\u4E5F\u4F1A\u56DE\u5230\u82F9\u65B9\u3002"), "lifeProgressMarkFont");
    new Setting(section).setName(t("\u51FA\u751F\u65E5\u671F")).setDesc(t("\u7528\u4E8E\u663E\u793A\u5DF2\u7ECF\u8D70\u8FC7\u7684\u5929\u6570\uFF1B\u53EA\u4FDD\u5B58\u5728\u672C\u5730\u63D2\u4EF6\u8BBE\u7F6E\u4E2D\u3002")).addText((input) => {
      input.inputEl.type = "date";
      input.setValue(this.plugin.settings.birthDate || "").onChange(async (value) => {
        this.plugin.settings.birthDate = value;
        await this.plugin.saveSettings();
        this.plugin.refreshViews();
      });
    });
    section = group(t("\u70ED\u529B\u56FE\u4E0E\u58F0\u97F3"));
    this.text(section, t("\u70ED\u529B\u56FE\u6807\u9898"), t("\u4F8B\u5982\uFF1A\u6587\u5B57\u70ED\u529B\u56FE\u3001\u5199\u4F5C\u8DB3\u8FF9\u3001\u65E5\u8BB0\u6C89\u6DC0\u3002"), "heatmapTitle");
    new Setting(section).setName(t("\u70ED\u529B\u56FE\u5468\u6570")).setDesc(t("\u663E\u793A\u6700\u8FD1 12\u201352 \u5468\u3002")).addSlider((slider) => slider.setLimits(12, 52, 1).setDynamicTooltip().setValue(Number(this.plugin.settings.heatmapWeeks) || 26).onChange(async (value) => {
      this.plugin.settings.heatmapWeeks = value;
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    }));
    new Setting(section).setName(language() === "zh" ? "\u684C\u9762\u4EA4\u4E92\u58F0\u97F3" : "Desk interaction sounds").setDesc(t("\u56DE\u770B\u8FC7\u53BB\u65E5\u671F\u65F6\u64AD\u653E\u8F7B\u5FAE\u7684\u672C\u5730\u523B\u5EA6\u58F0\u3002")).addToggle((toggle) => toggle.setValue(this.plugin.settings.rediscoverySoundEnabled !== false).onChange(async (value) => {
      this.plugin.settings.rediscoverySoundEnabled = value;
      await this.plugin.saveSettings();
    }));
    new Setting(section).setName(t("\u6EDA\u8F6E\u58F0\u97F3\u97F3\u91CF")).setDesc(t("\u58F0\u97F3\u53EA\u5728\u64CD\u4F5C\u65E5\u671F\u6EDA\u8F6E\u65F6\u64AD\u653E\u3002")).addSlider((slider) => slider.setLimits(0, 0.6, 0.02).setDynamicTooltip().setValue(Number.isFinite(Number(this.plugin.settings.rediscoverySoundVolume)) ? Number(this.plugin.settings.rediscoverySoundVolume) : 0.22).onChange(async (value) => {
      this.plugin.settings.rediscoverySoundVolume = value;
      await this.plugin.saveSettings();
    }));
    section = group(t("\u7B14\u8BB0\u4E0E\u5F85\u529E"));
    this.text(section, t("\u4ECA\u65E5\u968F\u7B14\u6587\u4EF6\u5939"), "", "dailyFolder");
    new Setting(section).setName(t("\u5F85\u529E\u62FE\u53D6\u6587\u4EF6\u5939")).setDesc(t("\u7559\u7A7A\u65F6\u626B\u63CF\u6574\u4E2A\u4ED3\u5E93\uFF1B\u9700\u8981\u9650\u5236\u8303\u56F4\u65F6\uFF0C\u6BCF\u884C\u586B\u5199\u4E00\u4E2A\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u4E5F\u53EF\u4EE5\u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\u3002\u5305\u542B\u8FD9\u4E9B\u6587\u4EF6\u5939\u53CA\u5176\u6240\u6709\u5B50\u6587\u4EF6\u5939\u3002")).addTextArea((input) => input.setPlaceholder(t("\u7559\u7A7A = \u6574\u4E2A\u4ED3\u5E93\n\u4F8B\u5982\uFF1A\u6BCF\u65E5\u968F\u7B14\n\u9879\u76EE")).setValue(this.plugin.settings.taskFolders || "").onChange(async (value) => {
      this.plugin.settings.taskFolders = value;
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    }));
    section = group(t("\u901A\u7528\u8BBE\u7F6E"));
    new Setting(section).setName(t("\u542F\u52A8\u65F6\u6253\u5F00\u4E3B\u9875")).addToggle((toggle) => toggle.setValue(this.plugin.settings.autoOpen).onChange(async (value) => {
      this.plugin.settings.autoOpen = value;
      await this.plugin.saveSettings();
    }));
    if (mobile) {
      languageInfo(section);
      el(containerEl, "p", "ad-settings-hint", t("\u4E3B\u9875\u53EA\u4FDD\u7559\u9700\u8981\u88AB\u770B\u89C1\u7684\u4FE1\u606F\u3002\u5168\u90E8\u6570\u636E\u5747\u4ECE\u672C\u5730\u4ED3\u5E93\u8BFB\u53D6\u3002"));
    }
  }
  text(parent, name, desc, key) {
    const localized = Object.hasOwn(defaultText, key);
    const showHint = localized && !Platform?.isMobile;
    new Setting(parent).setName(name).setDesc(showHint ? `${desc} ${t("\u7559\u7A7A\u4F7F\u7528\u968F\u8BED\u8A00\u5207\u6362\u7684\u9ED8\u8BA4\u6587\u6848\uFF1B\u81EA\u5B9A\u4E49\u6587\u5B57\u4FDD\u6301\u539F\u6837\u3002")}` : desc).addText((input) => input.setPlaceholder(localized ? t(defaultText[key]) : "").setValue(String(this.plugin.settings[key] || "")).onChange(async (value) => {
      this.plugin.settings[key] = value.trim();
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    }));
  }
  chooseImages(multiple) {
    const settings = this.plugin.settings;
    const current = multiple ? coverPaths(this.app.vault, settings.heroImages) : [settings.avatarPath].filter(Boolean);
    openImagePicker(this.app, multiple, current, async (paths) => {
      const changes = multiple ? { heroImages: paths.join("\n") } : { avatarPath: paths[0] || "" };
      if (!multiple && changes.avatarPath !== settings.avatarPath) changes.avatarPositionY = 50;
      if (multiple && settings.heroImagePath) changes.heroImagePath = "";
      await this.plugin.saveData({ ...settings, ...changes });
      Object.assign(settings, changes);
      const scroll = this.containerEl.scrollTop;
      this.display();
      this.containerEl.scrollTop = scroll;
      this.plugin.refreshViews();
    });
  }
  renderAvatarCrop(containerEl) {
    const avatarUrl = this.plugin.resolveImage(this.plugin.settings.avatarPath);
    if (!avatarUrl) return;
    const crop = containerEl.createDiv({ cls: "ad-avatar-crop-setting" });
    const stage = crop.createDiv({ cls: "ad-avatar-crop-stage" });
    const image = stage.createEl("img", { attr: { src: avatarUrl, alt: t("\u5934\u50CF\u88C1\u526A\u9884\u89C8"), draggable: "false" } });
    stage.createDiv({ cls: "ad-avatar-crop-guide" });
    const controls = crop.createDiv({ cls: "ad-avatar-crop-controls" });
    controls.createEl("strong", { text: t("\u8C03\u6574\u5934\u50CF\u8303\u56F4") });
    controls.createEl("span", { text: t("\u5728\u9884\u89C8\u4E2D\u4E0A\u4E0B\u62D6\u52A8\u56FE\u7247\uFF0C\u6216\u4F7F\u7528\u6ED1\u6746\u5FAE\u8C03\u3002") });
    const slider = controls.createEl("input", { attr: { type: "range", min: "0", max: "100", step: "1" } });
    const centerButton = controls.createEl("button", { text: t("\u6062\u590D\u5C45\u4E2D"), cls: "mod-cta" });
    const savedPosition = Number(this.plugin.settings.avatarPositionY);
    let position = Number.isFinite(savedPosition) ? Math.min(100, Math.max(0, savedPosition)) : 50;
    let startY = 0;
    let startPosition = position;
    const paint = (value) => {
      position = Math.min(100, Math.max(0, Number(value) || 0));
      slider.value = String(Math.round(position));
      image.style.objectPosition = `50% ${position}%`;
    };
    const persist = async () => {
      this.plugin.settings.avatarPositionY = Math.round(position);
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    };
    paint(position);
    slider.addEventListener("input", () => paint(slider.value));
    slider.addEventListener("change", persist);
    stage.addEventListener("pointerdown", (event) => {
      startY = event.clientY;
      startPosition = position;
      stage.setPointerCapture(event.pointerId);
      stage.addClass("is-dragging");
    });
    stage.addEventListener("pointermove", (event) => {
      if (!stage.hasPointerCapture(event.pointerId)) return;
      paint(startPosition - (event.clientY - startY) / Math.max(1, stage.clientHeight) * 100);
    });
    const finishDrag = async (event) => {
      if (!stage.hasPointerCapture(event.pointerId)) return;
      stage.releasePointerCapture(event.pointerId);
      stage.removeClass("is-dragging");
      await persist();
    };
    stage.addEventListener("pointerup", finishDrag);
    stage.addEventListener("pointercancel", finishDrag);
    centerButton.addEventListener("click", async () => {
      paint(50);
      await persist();
    });
  }
};
var AlexDeskPlugin = class extends Plugin {
  async onload() {
    this.views = /* @__PURE__ */ new Set();
    this.createElasticMesh = createElasticMesh2;
    this.systemAudioStream = null;
    this.systemAudioContext = null;
    this.systemAudioAnalyser = null;
    this.systemAudioData = null;
    this.systemAudioCapturePromise = null;
    this.systemAudioUnavailable = false;
    this.systemAudioNativeProcess = null;
    this.systemAudioNativeLevel = 0;
    this.systemAudioNativeSmoothed = 0;
    this.systemAudioNativeUpdatedAt = 0;
    const saved = await this.loadData();
    const isFirstInstall = saved == null;
    this.settings = Object.assign({}, DEFAULT_SETTINGS, saved);
    if (!saved || !Object.hasOwn(saved, "dailyFolder")) this.settings.dailyFolder = language() === "zh" ? "\u4ECA\u65E5\u968F\u7B14" : "Daily Notes";
    if (!this.settings.heroImages && saved?.heroImagePath) this.settings.heroImages = saved.heroImagePath;
    let settingsChanged = migrateTextSettings(this.settings);
    if (isFirstInstall) {
      try {
        await this.installExampleContent();
        settingsChanged = true;
      } catch (error) {
        console.warn("[Daily Desk] Example content could not be created", error);
      }
    }
    if (settingsChanged) await this.saveSettings();
    this.registerView(VIEW_TYPE, (leaf) => new AlexDeskView(leaf, this));
    this.addRibbonIcon("sparkles", t("\u6253\u5F00\u6BCF\u65E5\u4E13\u6CE8\u4E3B\u9875"), () => this.activateView());
    this.addCommand({ id: "open-alex-desk", name: t("\u6253\u5F00\u4E3B\u9875"), callback: () => this.activateView() });
    this.addSettingTab(new AlexDeskSettingTab(this.app, this));
    this.registerEvent(this.app.vault.on("modify", () => this.scheduleRefresh()));
    this.registerEvent(this.app.vault.on("create", () => this.scheduleRefresh()));
    this.app.workspace.onLayoutReady(() => {
      if (this.settings.autoOpen && !this.app.workspace.getLeavesOfType(VIEW_TYPE).length) this.activateView();
    });
  }
  onunload() {
    window.clearTimeout(this.refreshTimer);
    this.stopSystemAudioCapture();
    this.mobileReturnCleanup?.();
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  async installExampleContent() {
    await this.ensureFolder("Daily Desk Examples/images");
    for (const image of EXAMPLE_BANNERS) {
      if (!this.app.vault.getAbstractFileByPath(image.path)) {
        await this.app.vault.createBinary(image.path, base64ArrayBuffer(image.data));
      }
    }
    for (const note of exampleNotes()) {
      if (!this.app.vault.getAbstractFileByPath(note.path)) await this.app.vault.create(note.path, note.content);
    }
    this.settings.heroImages = EXAMPLE_BANNERS.map(({ path }) => path).join("\n");
    this.settings.carouselEnabled = true;
    this.settings.exampleContentVersion = 1;
  }
  refreshViews() {
    this.views.forEach((view) => view.render());
  }
  scheduleRefresh() {
    window.clearTimeout(this.refreshTimer);
    this.refreshTimer = window.setTimeout(() => this.refreshViews(), 750);
  }
  async startSystemAudioCapture(allowPrompt = false) {
    if (Platform?.isMobile || this.settings.systemSpectrumEnabled !== true) return false;
    if (this.systemAudioAnalyser && this.systemAudioStream?.active) {
      await this.systemAudioContext?.resume?.().catch(() => {
      });
      return true;
    }
    if (this.systemAudioCapturePromise) return this.systemAudioCapturePromise;
    if (this.systemAudioUnavailable && !allowPrompt) return false;
    if (allowPrompt) this.systemAudioUnavailable = false;
    this.systemAudioCapturePromise = (async () => {
      if (await this.startNativeAudioMeter()) return true;
      let stream = null;
      let firstError = null;
      if (allowPrompt && navigator.mediaDevices?.getDisplayMedia) {
        try {
          stream = await navigator.mediaDevices.getDisplayMedia({
            video: true,
            audio: true,
            systemAudio: "include",
            selfBrowserSurface: "exclude",
            surfaceSwitching: "exclude"
          });
        } catch (error) {
          firstError = error;
        }
      }
      if (stream && !stream.getAudioTracks?.().length) {
        stream.getTracks?.().forEach((track) => track.stop());
        stream = null;
      }
      try {
        if (!stream) {
          const electron = typeof require === "function" ? require("electron") : null;
          const sources = await electron?.desktopCapturer?.getSources?.({ types: ["screen"] });
          const source = sources?.[0];
          if (source && navigator.mediaDevices?.getUserMedia) {
            stream = await navigator.mediaDevices.getUserMedia({
              audio: { mandatory: { chromeMediaSource: "desktop" } },
              video: { mandatory: { chromeMediaSource: "desktop", chromeMediaSourceId: source.id, maxFrameRate: 1 } }
            });
          }
        }
      } catch (error) {
        firstError || (firstError = error);
      }
      if (!stream?.getAudioTracks?.().length) {
        stream?.getTracks?.().forEach((track) => track.stop());
        throw firstError || new Error("No system audio track was provided");
      }
      stream.getVideoTracks().forEach((track) => {
        track.enabled = false;
      });
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      const context = new AudioContextClass();
      const analyser = context.createAnalyser();
      analyser.fftSize = 128;
      analyser.minDecibels = -82;
      analyser.maxDecibels = -18;
      analyser.smoothingTimeConstant = 0.78;
      context.createMediaStreamSource(stream).connect(analyser);
      this.systemAudioStream = stream;
      this.systemAudioContext = context;
      this.systemAudioAnalyser = analyser;
      this.systemAudioData = new Uint8Array(analyser.frequencyBinCount);
      stream.getTracks().forEach((track) => track.addEventListener("ended", () => this.stopSystemAudioCapture(), { once: true }));
      await context.resume().catch(() => {
      });
      this.systemAudioUnavailable = false;
      return true;
    })().catch((error) => {
      console.warn("[Daily Desk] System audio visualizer unavailable", error);
      this.systemAudioUnavailable = true;
      this.stopSystemAudioCapture();
      if (allowPrompt) new Notice(t("\u5F53\u524D Obsidian \u6CA1\u6709\u63D0\u4F9B\u53EF\u7528\u7684\u7CFB\u7EDF\u97F3\u9891\u58F0\u9053\u3002\u8BF7\u786E\u8BA4\u5171\u4EAB\u7A97\u53E3\u4E2D\u52FE\u9009\u4E86\u7CFB\u7EDF\u97F3\u9891\u3002"), 6500);
      return false;
    }).finally(() => {
      this.systemAudioCapturePromise = null;
    });
    return this.systemAudioCapturePromise;
  }
  readSystemSpectrum(count = 42) {
    if (this.systemAudioNativeProcess && Date.now() - this.systemAudioNativeUpdatedAt < 800) {
      const thresholdSetting = Math.max(0, Math.min(40, Number(this.settings.systemSpectrumThreshold) || 0));
      const threshold = thresholdSetting / 1e3;
      const peak = Math.max(0, this.systemAudioNativeLevel - threshold);
      this.systemAudioNativeSmoothed = this.systemAudioNativeSmoothed * 0.62 + peak * 0.38;
      const responseGain = 4.4 - thresholdSetting * 0.045;
      const energy = Math.min(1, Math.pow(this.systemAudioNativeSmoothed * responseGain, 0.66));
      const phase = performance.now() / 118;
      return Array.from({ length: count }, (_, index) => {
        const position = count > 1 ? index / (count - 1) : 0.5;
        const centerWeight = 0.74 + (1 - Math.abs(position * 2 - 1)) * 0.26;
        const wave = 0.34 + Math.abs(Math.sin(phase * (0.72 + index % 6 * 0.018) + index * 0.67)) * 0.66;
        const ripple = 0.78 + Math.abs(Math.cos(phase * 0.43 - index * 0.31)) * 0.22;
        return energy * centerWeight * wave * ripple;
      });
    }
    const analyser = this.systemAudioAnalyser;
    const data = this.systemAudioData;
    if (!analyser || !data || !this.systemAudioStream?.active) return null;
    analyser.getByteFrequencyData(data);
    const half = Math.ceil(count / 2);
    const usableBins = Math.max(half, Math.floor(data.length * 0.72));
    const halfLevels = Array.from({ length: half }, (_, index) => {
      const start = Math.floor(index / half * usableBins);
      const end = Math.max(start + 1, Math.floor((index + 1) / half * usableBins));
      let peak = 0;
      for (let bin = start; bin < end; bin += 1) peak = Math.max(peak, data[bin] || 0);
      const normalized = Math.max(0, peak / 255 - 0.025);
      return Math.min(1, Math.pow(normalized * 1.55, 0.82));
    });
    return Array.from({ length: count }, (_, index) => {
      const mirroredIndex = index < count / 2 ? half - 1 - index : index - Math.floor(count / 2);
      return halfLevels[Math.min(half - 1, mirroredIndex)] || 0;
    });
  }
  isSystemAudioAudible(levels) {
    if (this.systemAudioNativeProcess && Date.now() - this.systemAudioNativeUpdatedAt < 800) {
      return this.systemAudioNativeLevel > 4e-3;
    }
    return Array.isArray(levels) && levels.some((level) => level > 0.02);
  }
  stopSystemAudioCapture() {
    const nativeProcess = this.systemAudioNativeProcess;
    this.systemAudioNativeProcess = null;
    this.systemAudioNativeLevel = 0;
    this.systemAudioNativeSmoothed = 0;
    this.systemAudioNativeUpdatedAt = 0;
    nativeProcess?.kill?.();
    const stream = this.systemAudioStream;
    this.systemAudioStream = null;
    this.systemAudioAnalyser = null;
    this.systemAudioData = null;
    stream?.getTracks?.().forEach((track) => track.stop());
    const context = this.systemAudioContext;
    this.systemAudioContext = null;
    context?.close?.().catch(() => {
    });
  }
  async startNativeAudioMeter() {
    if (Platform?.isMobile || typeof process === "undefined" || process.platform !== "win32") return false;
    const { spawn } = require("child_process");
    if (this.systemAudioNativeProcess && Date.now() - this.systemAudioNativeUpdatedAt < 800) return true;
    this.systemAudioNativeProcess?.kill?.();
    this.systemAudioNativeProcess = null;
    const encodedScript = Buffer.from(AUDIO_METER_SCRIPT, "utf16le").toString("base64");
    return new Promise((resolve) => {
      let settled = false;
      let buffer = "";
      let child;
      const finish = (connected) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeout);
        if (!connected) child?.kill?.();
        resolve(connected);
      };
      const timeout = window.setTimeout(() => finish(false), 3500);
      try {
        child = spawn("powershell.exe", [
          "-NoLogo",
          "-NoProfile",
          "-NonInteractive",
          "-EncodedCommand",
          encodedScript
        ], { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
        this.systemAudioNativeProcess = child;
        child.stderr.on("data", () => {
        });
        child.stdout.setEncoding("utf8");
        child.stdout.on("data", (chunk) => {
          buffer += chunk;
          const lines = buffer.split(/\r?\n/);
          buffer = lines.pop() || "";
          lines.forEach((line) => {
            const value = Number(line.trim());
            if (!Number.isFinite(value)) return;
            this.systemAudioNativeLevel = Math.max(0, Math.min(1, value));
            this.systemAudioNativeUpdatedAt = Date.now();
            finish(true);
          });
        });
        child.on("error", () => finish(false));
        child.on("exit", () => {
          if (this.systemAudioNativeProcess === child) this.systemAudioNativeProcess = null;
          finish(false);
        });
      } catch (_) {
        finish(false);
      }
    });
  }
  async activateView() {
    let leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      leaf = this.app.workspace.getLeaf("tab");
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    this.app.workspace.revealLeaf(leaf);
  }
  filesIn(folder) {
    const prefix = normalizePath(folder || "").replace(/\/$/, "");
    if (!prefix) return [];
    return this.app.vault.getMarkdownFiles().filter((file) => file.path.startsWith(`${prefix}/`));
  }
  taskFiles() {
    const allFiles = this.app.vault.getMarkdownFiles();
    const folders = String(this.settings.taskFolders || "").split(/\r?\n|,/).map((folder) => normalizePath(folder.trim()).replace(/^\.\/?/, "").replace(/\/$/, "")).filter(Boolean);
    if (!folders.length) return allFiles;
    return allFiles.filter((file) => folders.some((folder) => file.path === folder || file.path.startsWith(`${folder}/`)));
  }
  async read(file) {
    try {
      return await this.app.vault.cachedRead(file);
    } catch (_) {
      return "";
    }
  }
  resolveImage(path) {
    if (!path) return "";
    const file = this.app.vault.getAbstractFileByPath(normalizePath(path.trim()));
    return file instanceof TFile ? this.app.vault.getResourcePath(file) : "";
  }
  resolveHeroImages(noteEntries) {
    return coverPaths(this.app.vault, this.settings.heroImages).map((path) => this.app.vault.getAbstractFileByPath(path)).filter((file) => file instanceof TFile).map((file) => {
      const noteEntry = noteEntries.find((entry) => entry.source.includes(file.path) || entry.source.includes(file.name) || entry.source.includes(file.basename));
      const frontmatter = noteEntry ? this.app.metadataCache.getFileCache(noteEntry.file)?.frontmatter : null;
      const rawDate = frontmatter?.date || frontmatter?.created || frontmatter?.createdAt;
      let dateMoment = rawDate ? window.moment(rawDate) : null;
      if (!dateMoment?.isValid()) {
        const basenameDate = noteEntry?.file.basename.match(/\d{4}-\d{2}-\d{2}/)?.[0];
        dateMoment = basenameDate ? window.moment(basenameDate, "YYYY-MM-DD") : window.moment(file.stat.ctime);
      }
      return {
        path: file.path,
        name: file.basename,
        url: this.app.vault.getResourcePath(file),
        noteFile: noteEntry?.file || null,
        date: formatDate(dateMoment)
      };
    });
  }
  async collectData() {
    const now = window.moment();
    const todayName = now.format("YYYY-MM-DD");
    const dailyFiles = this.filesIn(this.settings.dailyFolder);
    const todayFile = dailyFiles.find((file) => file.basename === todayName) || dailyFiles.find((file) => file.basename.includes(now.format("YYYY\u5E74MM\u6708DD\u65E5")));
    const todaySource = todayFile ? await this.read(todayFile) : "";
    const allFiles = this.app.vault.getMarkdownFiles();
    const allSources = await Promise.all(allFiles.map((file) => this.read(file)));
    const allEntries = allFiles.map((file, index) => ({
      file,
      source: allSources[index],
      characters: countCharacters(allSources[index])
    }));
    const totalCharacters = allEntries.reduce((sum, entry) => sum + entry.characters, 0);
    const currentMonthKey = now.format("YYYY-MM");
    const monthEntries = allEntries.filter((entry) => window.moment(entry.file.stat.mtime).format("YYYY-MM") === currentMonthKey);
    const monthUpdates = monthEntries.length;
    const dailyEntries = await Promise.all(dailyFiles.map(async (file) => {
      const source = await this.read(file);
      return {
        file,
        key: file.basename.match(/^\d{4}-\d{2}-\d{2}$/) ? file.basename : "",
        characters: countCharacters(source),
        preview: excerpt(source, 96)
      };
    }));
    const dailyMap = new Map(dailyEntries.filter((entry) => entry.key).map((entry) => [entry.key, entry]));
    const datedDailyEntries = dailyEntries.filter((entry) => entry.key).sort((a, b) => a.key.localeCompare(b.key));
    const earliestDailyMoment = datedDailyEntries.length ? window.moment(datedDailyEntries[0].key, "YYYY-MM-DD", true) : now.clone().startOf("day");
    const configuredBirth = window.moment(String(this.settings.birthDate || ""), "YYYY-MM-DD", true);
    const hasBirthDate = configuredBirth.isValid() && !configuredBirth.isAfter(now, "day");
    const lifeStart = hasBirthDate ? configuredBirth.clone().startOf("day") : earliestDailyMoment.clone().startOf("day");
    const livedDays = Math.max(0, now.clone().startOf("day").diff(lifeStart, "days"));
    const journalSpanDays = Math.max(1, now.clone().startOf("day").diff(earliestDailyMoment, "days") + 1);
    const lifeProgress = {
      hasBirthDate,
      livedDays,
      journalSpanDays,
      maxOffset: hasBirthDate ? Math.max(1, livedDays) : Math.max(365, journalSpanDays - 1),
      noteDays: dailyMap
    };
    const currentMonthDaily = dailyEntries.filter((entry) => entry.key.startsWith(currentMonthKey) && entry.characters);
    const heatmapWeeks = Math.max(12, Math.min(52, Number(this.settings.heatmapWeeks) || 26));
    const heatmapStart = now.clone().startOf("isoWeek").subtract(heatmapWeeks - 1, "weeks");
    const heatmapDays = Array.from({ length: heatmapWeeks * 7 }, (_, index) => {
      const moment = heatmapStart.clone().add(index, "days");
      const key = moment.format("YYYY-MM-DD");
      const entry = dailyMap.get(key);
      return {
        label: formatDate(moment),
        characters: entry?.characters || 0,
        preview: entry?.preview || "",
        isToday: key === now.format("YYYY-MM-DD"),
        dailyFile: entry?.file
      };
    });
    const monthLabels = [];
    let lastMonth = "";
    for (let column = 0; column < heatmapWeeks; column += 1) {
      const weekMoment = heatmapStart.clone().add(column, "weeks");
      const monthKey = weekMoment.format("YYYY-MM");
      if (monthKey !== lastMonth) {
        monthLabels.push({ column, label: formatDate(weekMoment, "month") });
        lastMonth = monthKey;
      }
    }
    const heatmapActive = heatmapDays.filter((day) => day.characters);
    const bestHeatmapDay = heatmapActive.reduce(
      (best, day) => day.characters > best.characters ? day : best,
      { characters: 0, label: t("\u6682\u65E0\u8BB0\u5F55"), preview: "", dailyFile: null }
    );
    const sourceItem = (entry, meta) => ({
      file: entry.file,
      label: entry.file.basename,
      meta
    });
    const byModified = [...allEntries].sort((a, b) => b.file.stat.mtime - a.file.stat.mtime);
    const byCharacters = [...allEntries].sort((a, b) => b.characters - a.characters);
    const taskFilePaths = new Set(this.taskFiles().map((file) => file.path));
    const taskEntries = allEntries.filter((entry) => taskFilePaths.has(entry.file.path)).flatMap((entry) => String(entry.source || "").split(/\r?\n/).map((line, lineIndex) => {
      const match = line.match(/^\s*[-*+]\s+\[([ xX])\]\s+(.+)$/);
      return match ? {
        file: entry.file,
        text: match[2].trim(),
        rawLine: line,
        lineIndex,
        completed: match[1].toLowerCase() === "x",
        modified: entry.file.stat.mtime
      } : null;
    }).filter(Boolean)).sort((a, b) => b.modified - a.modified);
    const taskQueue = {
      pending: taskEntries.filter((task) => !task.completed),
      completed: taskEntries.filter((task) => task.completed),
      completedTotal: taskEntries.filter((task) => task.completed).length,
      sourceCount: new Set(taskEntries.map((task) => task.file.path)).size
    };
    const monthCharacters = currentMonthDaily.reduce((sum, entry) => sum + entry.characters, 0);
    const todayCharacters = countCharacters(todaySource);
    const insightMetrics = {
      notes: {
        icon: "file-text",
        label: t(METRIC_LABELS.notes),
        value: allFiles.length,
        detailTitle: t("\u6784\u6210\u7B14\u8BB0\u603B\u6570\u7684\u6700\u8FD1\u6587\u4EF6"),
        items: byModified.map((entry) => sourceItem(entry, t("\u66F4\u65B0\u4E8E {0}", formatDate(window.moment(entry.file.stat.mtime), "updated"))))
      },
      characters: {
        icon: "text",
        label: t(METRIC_LABELS.characters),
        value: totalCharacters,
        detailTitle: t("\u5B57\u6570\u6700\u591A\u7684\u7B14\u8BB0"),
        items: byCharacters.map((entry) => sourceItem(entry, t("{0} \u5B57", compactNumber(entry.characters))))
      },
      monthUpdates: {
        icon: "calendar-days",
        label: t(METRIC_LABELS.monthUpdates),
        value: monthUpdates,
        detailTitle: t("\u672C\u6708\u66F4\u65B0\u8FC7\u7684\u7B14\u8BB0"),
        items: monthEntries.sort((a, b) => b.file.stat.mtime - a.file.stat.mtime).map((entry) => sourceItem(entry, formatDate(window.moment(entry.file.stat.mtime), "updated")))
      },
      activeDays: {
        icon: "flame",
        label: t(METRIC_LABELS.activeDays),
        value: currentMonthDaily.length,
        detailTitle: t("\u672C\u6708\u5199\u4E0B\u6587\u5B57\u7684\u65E5\u8BB0"),
        items: currentMonthDaily.sort((a, b) => b.key.localeCompare(a.key)).map((entry) => sourceItem(entry, t("{0} \xB7 {1} \u5B57", entry.key, compactNumber(entry.characters))))
      },
      todayCharacters: {
        icon: "pen-line",
        label: t(METRIC_LABELS.todayCharacters),
        value: todayCharacters,
        detailTitle: t("\u4ECA\u5929\u7684\u6587\u5B57"),
        items: todayFile ? [sourceItem({ file: todayFile }, t("{0} \u5B57", compactNumber(todayCharacters)))] : []
      },
      monthCharacters: {
        icon: "chart-no-axes-column",
        label: t(METRIC_LABELS.monthCharacters),
        value: monthCharacters,
        detailTitle: t("\u672C\u6708\u6BCF\u65E5\u6587\u5B57"),
        items: currentMonthDaily.sort((a, b) => b.key.localeCompare(a.key)).map((entry) => sourceItem(entry, t("{0} \xB7 {1} \u5B57", entry.key, compactNumber(entry.characters))))
      }
    };
    return {
      greeting: greeting(now.hour()),
      dateLabel: formatDate(now),
      weekday: formatDate(now, "weekday"),
      avatarUrl: this.resolveImage(this.settings.avatarPath),
      heroImages: this.resolveHeroImages(allEntries),
      todayFile,
      todayMarkdown: todaySource,
      todayCharacters,
      lifeProgress,
      totalNotes: allFiles.length,
      totalCharacters,
      monthUpdates,
      insightMetrics,
      taskQueue,
      heatmap: {
        weeks: heatmapWeeks,
        days: heatmapDays,
        monthLabels,
        activeDays: heatmapActive.length,
        totalCharacters: heatmapActive.reduce((sum, day) => sum + day.characters, 0),
        averageCharacters: heatmapActive.length ? Math.round(heatmapActive.reduce((sum, day) => sum + day.characters, 0) / heatmapActive.length) : 0,
        bestDay: bestHeatmapDay
      }
    };
  }
  async ensureFolder(folder) {
    const normalized = normalizePath(folder);
    let current = "";
    for (const segment of normalized.split("/").filter(Boolean)) {
      current = current ? `${current}/${segment}` : segment;
      if (!this.app.vault.getAbstractFileByPath(current)) await this.app.vault.createFolder(current);
    }
    return normalized;
  }
  async toggleTask(task) {
    await this.app.vault.process(task.file, (source) => {
      const eol = source.includes("\r\n") ? "\r\n" : "\n";
      const lines = source.split(/\r?\n/);
      let index = task.lineIndex;
      if (lines[index] !== task.rawLine) index = lines.findIndex((line) => line === task.rawLine);
      if (index < 0 || !/^\s*[-*+]\s+\[[ xX]\]\s+/.test(lines[index])) {
        throw new Error(t("\u65E0\u6CD5\u5B9A\u4F4D\u5F85\u529E\u6240\u5728\u884C\u3002"));
      }
      lines[index] = task.completed ? lines[index].replace(/\[[xX]\]/, "[ ]") : lines[index].replace(/\[ \]/, "[x]");
      return lines.join(eol);
    });
    this.refreshViews();
  }
  async openToday() {
    const now = window.moment();
    const folder = await this.ensureFolder(this.settings.dailyFolder || "Daily Notes");
    const path = normalizePath(`${folder}/${now.format("YYYY-MM-DD")}.md`);
    let file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) {
      const tag = language() === "zh" ? "\u6BCF\u65E5\u968F\u7B14" : "daily-note";
      file = await this.app.vault.create(path, `---
date: ${now.format("YYYY-MM-DD")}
tags:
  - ${tag}
---

# ${now.format("YYYY-MM-DD")}

`);
    }
    await this.openFile(file);
  }
  async openFile(file) {
    if (!(file instanceof TFile)) return;
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.openFile(file);
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
    if (Platform?.isMobile) {
      this.mobileReturnCleanup?.();
      const label = language() === "zh" ? "\u8FD4\u56DE Daily Desk" : "Back to Daily Desk";
      const button = leaf.view?.addAction ? leaf.view.addAction("house", label, () => {
      }) : el(document.body, "button", "view-action clickable-icon");
      button.addClass("ad-mobile-return");
      button.setAttribute("aria-label", label);
      button.title = label;
      setIcon(button, "house");
      this.mobileReturnCleanup = () => button.remove();
      this.mobileReturnButton = button;
      button.addEventListener("click", async () => {
        button.disabled = true;
        try {
          await this.activateView();
          this.mobileReturnCleanup?.();
        } finally {
          button.disabled = false;
        }
      });
    }
  }
};
module.exports = AlexDeskPlugin;
/*!
 * ElasticMesh adaptation based on React Bits.
 * Copyright (c) 2026 David Haz.
 * MIT + Commons Clause License Condition v1.0.
 * Permission is granted to use, copy, modify, merge, publish, and distribute
 * the software as part of an application, website, or product, provided this
 * notice is retained. The component itself may not be sold, sublicensed, or
 * redistributed alone, in a bundle, or as a ported version.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
 * Full terms: THIRD_PARTY_NOTICES.md and https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
 */
