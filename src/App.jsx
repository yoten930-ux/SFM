import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Search,
  Plus,
  Barcode,
  CalendarDays,
  MapPin,
  Snowflake,
  Sun,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Trash2,
  Edit2,
  X,
  Package,
  Settings,
  Save,
  FileUp,
  FileDown,
  Camera,
  Loader2,
  Store,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Info,
  LogOut,
  Minus,
  RefreshCw,
  Globe,
  Users,
  UserPlus
} from "lucide-react";

// --- 🌐 多國語言字典 (Translations) ---
const TRANSLATIONS = {
  zh: {
    appTitle: "向即期品說再見",
    manager: "管理",
    staff: "一般",
    store: "店",
    change: "更換",
    empIdPlaceholder: "請輸入員工編號...",
    login: "登 入",
    copyright: "向即期品說再見. All rights reserved.",
    designedBy: "Designed by NHS Peter Chen (Yow-Tyng Chen)",
    loginSuccess: "登入成功：{name} ({role})",
    loginError: "找不到此員工編號，請確認後重試",
    allProducts: "全部商品",
    warning: "近期警戒",
    expired: "已過期",
    soldOutList: "已售完清單",
    all: "全部",
    roomTemp: "常溫",
    frozen: "冷凍",
    searchPlaceholder: "搜尋名稱或條碼...",
    allLocations: "全地點",
    sortByName: "依名稱",
    sortByExpiry: "依到期日",
    sortByQuantity: "依數量",
    sortByReceive: "依進貨日",
    sortByLocation: "依地點",
    selectAll: "全選本頁",
    selectedCount: "已選",
    totalCount: "共",
    items: "組",
    bulkDelete: "大量刪除",
    totalQty: "總數量",
    firstToExpire: "全店最先到期",
    locationUnassigned: "未指定",
    pendingCheck: "待確認",
    qty: "數量",
    receiveShort: "進",
    expiryShort: "期",
    updateSuffix: "異動",
    system: "系統",
    statusExpired: "已過期",
    statusDanger: "高度警戒",
    statusWarning: "中度警戒",
    statusSafe: "安全無虞",
    statusInvalid: "日期異常",
    invalidDateCount: "日期異常",
    overDays: "超{days}天",
    leftDays: "剩{days}天",
    soldOut: "已售完",
    markSoldOut: "賣完",
    split: "分貨",
    noProducts: "目前條件下沒有商品唷！",
    pagePrefix: "第",
    pageMiddle: "頁，共",
    pageSuffix: "頁",
    addProduct: "新增商品",
    settingsTitle: "店鋪管理設定",
    syncToSheet: "將目前庫存覆蓋至試算表",
    syncing: "覆蓋同步中...",
    locationSettings: "地點設定",
    newLocationPlaceholder: "輸入新地點名稱...",
    add: "新增",
    userManagement: "人員權限管理",
    empId: "員編",
    empName: "姓名(選填)",
    roleAdmin: "管理",
    roleStaff: "一般",
    confirmUpdate: "確認更新",
    cancel: "取消",
    editProduct: "編輯商品",
    barcode: "商品條碼",
    productName: "商品名稱",
    tempCategory: "溫層選擇",
    location: "存放地點",
    pleaseSelect: "請選擇...",
    receiveDate: "進貨日期",
    expiryDate: "有效期限",
    reminderDays: "提醒(天)",
    secondReminder: "第二提醒",
    notEnabled: "未啟用",
    saveData: "儲存資料",
    splitStock: "拆分庫存 (分貨)",
    originalLocation: "原地點",
    originalQty: "原數量",
    moveOutQty: "要移出多少數量？",
    moveToLocation: "移到哪個新地點？",
    selectNewLocation: "請選擇新地點...",
    confirmSplit: "確認分貨",
    calendarTitle: "效期日曆",
    weekdays: ["日", "一", "二", "三", "四", "五", "六"], 
    expiringProducts: "到期商品",
    noExpiringProducts: "此日無商品到期",
    toastLibError: "載入外部套件失敗，請檢查網路連線",
    toastNoPermission: "權限不足：僅管理者可操作",
    toastDeleted: "商品已刪除",
    toastBulkDeleted: "成功刪除 {count} 筆商品",
    toastExportSuccess: "匯出成功",
    toastImportSuccess: "匯入完成！成功：{success} 筆，略過：{skipped} 筆",
    toastImportFail: "匯入失敗，請確認檔案格式",
    toastSplitSuccess: "分貨成功！已分配至新地點",
    toastSplitQtyError: "拆分數量必須大於 0 且小於原本總數",
    toastSplitLocError: "請選擇新地點",
    toastSplitSameLocError: "新地點不能與原地點相同",
    toastAddSuccess: "新增成功",
    toastEditSuccess: "修改成功",
    toastUserAdded: "員工新增成功",
    toastUserDeleted: "員工已刪除",
    toastUserEmptyError: "員編不能為空",
    toastUserExistsError: "此員編已存在",
    toastUserLastAdminError: "必須至少保留一名管理員！",
    toastLocAdded: "新增成功",
    toastLocUpdated: "地點已更新",
    toastLocUpdateError: "更新地點失敗",
    toastLocExists: "該地點名稱已存在",
    toastLocEmpty: "地點名稱不能為空",
    toastDateAutoFill: "已自動從檔名帶入進貨日期：{date}",
    systemPrompt: "系統提示",
    confirm: "確認",
    deleteConfirm: "確定要刪除這筆庫存嗎？",
    bulkDeleteConfirm: "確定要刪除選取的 {count} 筆庫存嗎？",
    deleteLocConfirm: "刪除地點 {loc}?",
    deleteUserConfirm: "確定要刪除員工 {name} ({empId}) 嗎？",
    cameraError: "相機啟動錯誤",
    alignBarcode: "請對準條碼",
    loading: "載入中...",
    toastSyncSuccess: "整店庫存已完美覆蓋同步至試算表！",
    toastMarkSoldOut: "「{name}」已標記為賣完",
    originalLocSuffix: "(原地點)",
    toastMergeSuccess: "已合併至既有批次（總數：{qty}）",
    toastMergeReminderUpdated: "已合併至既有批次（總數：{qty}，提醒天數已更新）",
    toastNameMismatchWarning: "注意：條碼與既有商品「{existingName}」相同但名稱不同，已另建新筆，請確認！",
    toastValidationNameEmpty: "商品名稱不能為空",
    toastValidationExpiryInvalid: "有效期限必填且必須為真實存在的日期",
    toastValidationReceiveInvalid: "進貨日期必填且必須為真實存在的日期",
    toastValidationExpiryBeforeReceive: "有效期限不可早於進貨日期，請修正其中一個日期",
    toastValidationQtyInvalid: "數量必須為非負整數",
    toastValidationQtyPositive: "新增商品時數量必須大於 0",
    toastValidationReminderRange: "提醒天數必須為 0 至 365 的整數",
    toastValidationReminder2Invalid: "第二提醒天數必須為 0 至 365 的整數，且小於第一提醒天數",
    toastValidationLocationRequired: "請選擇存放地點",
    confirmExpiredProduct: "此商品有效期限（{date}）已過期，確定仍要登記入庫嗎？",
    confirmEditZeroSoldOut: "數量設為 0 將標記為「已售完」，確定要儲存嗎？",
    confirmQtyConflict: "此商品數量已被他人修改為 {serverQty}（您開啟編輯時為 {originalQty}），確定要覆蓋為 {newQty} 嗎？",
    toastSplitInsufficientQty: "分貨失敗：雲端最新庫存不足（目前剩餘 {qty}），操作已取消",
    toastOpFailed: "操作失敗：{reason}",
    toastBatchResult: "作業完成：成功 {success} 筆，失敗 {failed} 筆",
    toastImportSummary: "匯入完成！新增 {added} 筆、合併 {merged} 筆、略過 {skipped} 筆（提醒：重跑同一檔案會再次累加數量）",
    toastImportSummaryWithFail: "匯入完成（部分失敗）：新增 {added} 筆、合併 {merged} 筆、略過 {skipped} 筆、寫入失敗 {failed} 筆",
    toastFilenameDateInvalid: "檔名日期「{raw}」無效，已改用今日日期：{date}",
    importBlankLocationNotice: "提醒：{count} 筆存放地點空白",
    importFailedBannerTitle: "匯入部分失敗，以下區段尚未寫入（可只重跑失敗段，成功段不會重送）：",
    importFailedChunkItem: "第 {chunk} 段（彙總後第 {start}–{end} 筆）：{reason}",
    retryFailedChunksBtn: "只重跑失敗段",
    retryingFailedChunks: "重跑失敗段中...",
    toastRetryAllSuccess: "失敗段已全數重跑成功！",
    toastRetryPartialFail: "重跑完成：成功 {success} 筆，仍有 {failed} 筆失敗",
    dismiss: "關閉",
    lastUpdatedLabel: "最後異動",
    auditLogTitle: "異動紀錄",
    auditLogSubtitle: "僅保留最近 45 天紀錄（預設顯示最近 7 天）",
    auditDateStart: "起始日期",
    auditDateEnd: "結束日期",
    auditEmpPlaceholder: "員工編號...",
    auditKeywordPlaceholder: "商品名稱或條碼...",
    auditAllActions: "全部動作",
    auditActionAdd: "新增",
    auditActionMerge: "新增合併",
    auditActionEdit: "編輯",
    auditActionRestore: "復原售完",
    auditActionQtyMinus: "數量-1",
    auditActionMarkSoldOut: "標記售完",
    auditActionSplit: "分貨",
    auditActionDelete: "刪除",
    auditActionBulkDelete: "批次刪除",
    auditActionImport: "Excel匯入",
    auditActionImportRetry: "匯入重跑",
    auditActionLocationRename: "地點改名",
    auditActionUserAdd: "新增人員",
    auditActionUserDelete: "刪除人員",
    auditSearchBtn: "查詢",
    auditLoadMore: "載入更多",
    auditNoRecords: "此條件下沒有異動紀錄",
    auditDateClamped: "查詢範圍上限為 45 天，已自動調整起始日期",
    auditWriteFailToast: "注意：異動紀錄寫入失敗（原操作已完成）",
    auditColTime: "時間",
    auditColActor: "員工",
    auditColAction: "動作",
    auditColProduct: "商品",
    auditColExpiry: "效期",
    auditColLocation: "地點",
    auditColQty: "數量變化",
    selectStorePrompt: "請選擇店別",
    empIdLabel: "員工編號",
    empIdHelper: "輸入員工編號登入",
    dueToday: "今天到期",
    due7Days: "7天內到期",
    offlineBannerTitle: "目前為離線／本機模式，資料僅存於此裝置，尚未同步至雲端",
    offlineBannerSub: "恢復連線後請重新整理以切回雲端模式；離線期間本機異動不會自動合併至雲端。",
    toastOnlineRecovered: "網路已恢復！若目前為本機模式，請重新整理頁面以連線雲端（本機異動不會自動合併）。",
    toastSyncSentUnverified: "已送出同步請求至試算表（受瀏覽器限制無法確認遠端寫入結果）",
    toastSyncFailed: "同步至試算表失敗：{reason}，請檢查網路後重試",
    importPreviewTitle: "Excel 匯入預覽",
    importPreviewFile: "檔案名稱",
    importPreviewTotalRows: "原始總列數",
    importPreviewAggCount: "彙總後筆數",
    importPreviewAdd: "預計新增",
    importPreviewMerge: "預計合併",
    importPreviewSkip: "略過筆數",
    importPreviewBlankLoc: "地點空白",
    importPreviewNameMismatch: "條碼名稱不符",
    importPreviewDetailTitle: "前 20 筆明細預覽",
    importPreviewSkipReasons: "略過原因清單",
    importPreviewExpandAll: "展開全部 ({count} 筆)",
    importPreviewCollapse: "收合",
    importPreviewConfirm: "確認匯入",
    importPreviewActionAdd: "新增",
    importPreviewActionMerge: "合併",
    importPreviewActionSkip: "略過",
    importPreviewDiffNote: "（與預覽差異：期間庫存已異動，實際新增 {added}／合併 {merged}）",
    errHintNetwork: "網路連線異常，請確認網路後重試（若為匯入部分失敗，請點「只重跑失敗段」）",
    errHintPermission: "權限不足或連線逾時，請重新整理頁面後再試",
    versionLabel: "版本",
  },
  en: {
    appTitle: "Expiry Manager",
    manager: "Admin",
    staff: "Staff",
    store: "Store",
    change: "Change",
    empIdPlaceholder: "Enter Employee ID...",
    login: "Log In",
    copyright: "Expiry Manager. All rights reserved.",
    designedBy: "Designed by NHS Peter Chen (Yow-Tyng Chen)",
    loginSuccess: "Login Success: {name} ({role})",
    loginError: "Employee ID not found, please try again",
    allProducts: "All Items",
    warning: "Warning",
    expired: "Expired",
    soldOutList: "Sold Out",
    all: "All",
    roomTemp: "Room Temp",
    frozen: "Frozen",
    searchPlaceholder: "Search name or barcode...",
    allLocations: "All Locations",
    sortByName: "By Name",
    sortByExpiry: "By Expiry",
    sortByQuantity: "By Quantity",
    sortByReceive: "By Received",
    sortByLocation: "By Location",
    selectAll: "Select All",
    selectedCount: "Selected",
    totalCount: "Total",
    items: "items",
    bulkDelete: "Bulk Delete",
    totalQty: "Total Qty",
    firstToExpire: "First to Expire",
    locationUnassigned: "Unassigned",
    pendingCheck: "Check Req.",
    qty: "Qty",
    receiveShort: "In",
    expiryShort: "Exp",
    updateSuffix: "",
    system: "System",
    statusExpired: "Expired",
    statusDanger: "High Risk",
    statusWarning: "Warning",
    statusSafe: "Safe",
    statusInvalid: "Invalid Date",
    invalidDateCount: "Invalid Date",
    overDays: "{days}d over",
    leftDays: "{days}d left",
    soldOut: "Sold Out",
    markSoldOut: "Sold Out",
    split: "Split",
    noProducts: "No products found with current filters!",
    pagePrefix: "Page",
    pageMiddle: "of",
    pageSuffix: "",
    addProduct: "Add Product",
    settingsTitle: "Store Settings",
    syncToSheet: "Sync stock to Google Sheets",
    syncing: "Syncing...",
    locationSettings: "Location Settings",
    newLocationPlaceholder: "New location name...",
    add: "Add",
    userManagement: "User Management",
    empId: "Emp ID",
    empName: "Name (Opt)",
    roleAdmin: "Admin",
    roleStaff: "Staff",
    confirmUpdate: "Confirm",
    cancel: "Cancel",
    editProduct: "Edit Product",
    barcode: "Barcode",
    productName: "Product Name",
    tempCategory: "Temperature",
    location: "Location",
    pleaseSelect: "Select...",
    receiveDate: "Receive Date",
    expiryDate: "Expiry Date",
    reminderDays: "Reminder (Days)",
    secondReminder: "2nd Reminder",
    notEnabled: "Disabled",
    saveData: "Save",
    splitStock: "Split Stock",
    originalLocation: "Original Loc",
    originalQty: "Original Qty",
    moveOutQty: "Quantity to move?",
    moveToLocation: "Move to which new location?",
    selectNewLocation: "Select new location...",
    confirmSplit: "Confirm Split",
    calendarTitle: "Expiry Calendar",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    expiringProducts: "Expiring Products",
    noExpiringProducts: "No expiring products on this day",
    toastLibError: "Failed to load libraries, check network",
    toastNoPermission: "Permission denied: Admin only",
    toastDeleted: "Product deleted",
    toastBulkDeleted: "Deleted {count} products successfully",
    toastExportSuccess: "Export successful",
    toastImportSuccess: "Import done! Success: {success}, Skipped: {skipped}",
    toastImportFail: "Import failed, check file format",
    toastSplitSuccess: "Split successful! Assigned to new location",
    toastSplitQtyError: "Split quantity must be > 0 and < original quantity",
    toastSplitLocError: "Please select a new location",
    toastSplitSameLocError: "New location cannot be the same as original",
    toastAddSuccess: "Added successfully",
    toastEditSuccess: "Updated successfully",
    toastUserAdded: "User added successfully",
    toastUserDeleted: "User deleted",
    toastUserEmptyError: "Employee ID cannot be empty",
    toastUserExistsError: "Employee ID already exists",
    toastUserLastAdminError: "Must retain at least one Admin!",
    toastLocAdded: "Added successfully",
    toastLocUpdated: "Location updated",
    toastLocUpdateError: "Failed to update location",
    toastLocExists: "Location name already exists",
    toastLocEmpty: "Location name cannot be empty",
    toastDateAutoFill: "Auto-filled date from filename: {date}",
    systemPrompt: "System Prompt",
    confirm: "Confirm",
    deleteConfirm: "Are you sure you want to delete this product?",
    bulkDeleteConfirm: "Are you sure you want to delete {count} selected products?",
    deleteLocConfirm: "Delete location {loc}?",
    deleteUserConfirm: "Delete user {name} ({empId})?",
    cameraError: "Camera error",
    alignBarcode: "Align barcode",
    loading: "Loading...",
    toastSyncSuccess: "Inventory synced to Google Sheets successfully!",
    toastMarkSoldOut: "Marked '{name}' as sold out",
    originalLocSuffix: "(Original)",
    toastMergeSuccess: "Merged into existing batch (Total: {qty})",
    toastMergeReminderUpdated: "Merged into existing batch (Total: {qty}, reminder updated)",
    toastNameMismatchWarning: "Notice: Barcode matches '{existingName}' with a different name. Created as new entry, please verify!",
    toastValidationNameEmpty: "Product name cannot be empty",
    toastValidationExpiryInvalid: "Expiry date is required and must be a valid calendar date",
    toastValidationReceiveInvalid: "Receive date is required and must be a valid calendar date",
    toastValidationExpiryBeforeReceive: "Expiry date cannot be earlier than receive date",
    toastValidationQtyInvalid: "Quantity must be a non-negative integer",
    toastValidationQtyPositive: "Quantity must be greater than 0 when adding a new product",
    toastValidationReminderRange: "Reminder days must be an integer between 0 and 365",
    toastValidationReminder2Invalid: "2nd reminder must be an integer (0-365) and less than 1st reminder",
    toastValidationLocationRequired: "Please select a storage location",
    confirmExpiredProduct: "Expiry date ({date}) is already expired. Still save this record?",
    confirmEditZeroSoldOut: "Setting quantity to 0 will mark this item as Sold Out. Continue?",
    confirmQtyConflict: "Quantity was updated by someone else to {serverQty} (was {originalQty}). Overwrite with {newQty}?",
    toastSplitInsufficientQty: "Split failed: insufficient latest stock (remaining: {qty}). Cancelled.",
    toastOpFailed: "Operation failed: {reason}",
    toastBatchResult: "Done: {success} succeeded, {failed} failed",
    toastImportSummary: "Import done! Added: {added}, Merged: {merged}, Skipped: {skipped} (Note: re-importing the same file will add quantities again)",
    toastImportSummaryWithFail: "Import done (partial failure): Added: {added}, Merged: {merged}, Skipped: {skipped}, Failed: {failed}",
    toastFilenameDateInvalid: "Invalid date '{raw}' in filename; using today ({date}) instead",
    importBlankLocationNotice: "Notice: {count} row(s) have blank location",
    importFailedBannerTitle: "Partial import failure. Failed chunks (retry only failed chunks without duplicating succeeded ones):",
    importFailedChunkItem: "Chunk #{chunk} (aggregated items {start}-{end}): {reason}",
    retryFailedChunksBtn: "Retry Failed Chunks Only",
    retryingFailedChunks: "Retrying...",
    toastRetryAllSuccess: "All failed chunks succeeded on retry!",
    toastRetryPartialFail: "Retry done: {success} succeeded, {failed} still failed",
    dismiss: "Dismiss",
    lastUpdatedLabel: "Last Updated",
    auditLogTitle: "Audit Logs",
    auditLogSubtitle: "Retained for 45 days (default: last 7 days)",
    auditDateStart: "Start Date",
    auditDateEnd: "End Date",
    auditEmpPlaceholder: "Employee ID...",
    auditKeywordPlaceholder: "Product name or barcode...",
    auditAllActions: "All Actions",
    auditActionAdd: "Add",
    auditActionMerge: "Add (Merged)",
    auditActionEdit: "Edit",
    auditActionRestore: "Restore Stock",
    auditActionQtyMinus: "Qty -1",
    auditActionMarkSoldOut: "Mark Sold Out",
    auditActionSplit: "Split",
    auditActionDelete: "Delete",
    auditActionBulkDelete: "Bulk Delete",
    auditActionImport: "Excel Import",
    auditActionImportRetry: "Import Retry",
    auditActionLocationRename: "Rename Location",
    auditActionUserAdd: "Add User",
    auditActionUserDelete: "Delete User",
    auditSearchBtn: "Search",
    auditLoadMore: "Load More",
    auditNoRecords: "No audit logs found",
    auditDateClamped: "Max query range is 45 days; start date adjusted",
    auditWriteFailToast: "Notice: Audit log write failed (main action succeeded)",
    auditColTime: "Time",
    auditColActor: "Staff",
    auditColAction: "Action",
    auditColProduct: "Product",
    auditColExpiry: "Expiry",
    auditColLocation: "Location",
    auditColQty: "Qty Change",
    selectStorePrompt: "Select your store",
    empIdLabel: "Employee ID",
    empIdHelper: "Enter your Employee ID to log in",
    dueToday: "Due Today",
    due7Days: "Due in 7 Days",
    offlineBannerTitle: "Offline / Local Mode: data is saved locally and NOT synced to cloud",
    offlineBannerSub: "Refresh when back online to reconnect; local edits will not auto-merge to cloud.",
    toastOnlineRecovered: "Connection restored! Refresh to reconnect to cloud (local edits do not auto-merge).",
    toastSyncSentUnverified: "Sync request sent to Google Sheets (result unverified due to browser CORS)",
    toastSyncFailed: "Google Sheets sync failed: {reason}. Check connection and retry.",
    importPreviewTitle: "Excel Import Preview",
    importPreviewFile: "File",
    importPreviewTotalRows: "Total Rows",
    importPreviewAggCount: "Aggregated",
    importPreviewAdd: "Will Add",
    importPreviewMerge: "Will Merge",
    importPreviewSkip: "Skipped",
    importPreviewBlankLoc: "Blank Loc",
    importPreviewNameMismatch: "Name Mismatch",
    importPreviewDetailTitle: "First 20 Rows Preview",
    importPreviewSkipReasons: "Skipped Rows",
    importPreviewExpandAll: "Show All ({count})",
    importPreviewCollapse: "Collapse",
    importPreviewConfirm: "Confirm Import",
    importPreviewActionAdd: "Add",
    importPreviewActionMerge: "Merge",
    importPreviewActionSkip: "Skip",
    importPreviewDiffNote: "(Diff from preview due to concurrent changes: added {added} / merged {merged})",
    errHintNetwork: "Network error. Check your connection and retry (for partial import, click 'Retry Failed Chunks Only').",
    errHintPermission: "Permission denied or session expired. Please refresh and try again.",
    versionLabel: "Version"
  }
};

const loadScript = (src) => {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Script load error for ${src}`));
    document.head.appendChild(script);
  });
};

const getTodayStr = () => {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
};

const AUDIT_RETENTION_DAYS = 45;
const APP_VERSION = "v3.0 (2026-12-21)";

const formatFriendlyError = (err, t) => {
  const msg = String(err?.message || err || "");
  const lower = msg.toLowerCase();
  if (lower.includes("network") || lower.includes("offline") || lower.includes("unavailable") || lower.includes("failed to fetch")) {
    return t('errHintNetwork');
  }
  if (lower.includes("permission") || lower.includes("unauthenticated")) {
    return t('errHintPermission');
  }
  return msg || "Unknown error";
};

const computeImportPlan = (aggregatedItems, existingProducts, nowStr, currentUserStr) => {
  const updatedProducts = [...existingProducts];
  const mergedExistingDeltas = {};
  const finalNewProducts = [];
  let addedCount = 0;
  let mergedCount = 0;
  const actionByAggKey = new Map();

  for (const aggItem of aggregatedItems) {
    const { _mergeKey, _hasExplicitReminder, _aggKey, ...cleanProd } = aggItem;
    const existingIdx = updatedProducts.findIndex(
      (p) => buildMergeKey(p) === _mergeKey && String(p.name || "").trim() === cleanProd.name
    );
    if (existingIdx >= 0) {
      const target = updatedProducts[existingIdx];
      const deltaQty = cleanProd.quantity;
      const mergedQty = (Number(target.quantity) || 0) + deltaQty;
      const earlierReceive = pickEarlierDate(target.receiveDate, cleanProd.receiveDate);
      const nextReminderDays = _hasExplicitReminder ? cleanProd.reminderDays : target.reminderDays;
      updatedProducts[existingIdx] = {
        ...target,
        quantity: mergedQty,
        isSoldOut: deltaQty > 0 ? false : target.isSoldOut,
        receiveDate: earlierReceive,
        reminderDays: nextReminderDays,
        updatedAt: nowStr,
        lastUpdatedBy: currentUserStr,
      };
      mergedExistingDeltas[target.id] = {
        deltaQty,
        receiveDate: earlierReceive,
        reminderDays: nextReminderDays,
        updatedAt: nowStr,
        lastUpdatedBy: currentUserStr,
      };
      mergedCount++;
      actionByAggKey.set(_aggKey, "merge");
    } else {
      updatedProducts.push(cleanProd);
      finalNewProducts.push(cleanProd);
      addedCount++;
      actionByAggKey.set(_aggKey, "add");
    }
  }

  return {
    updatedProducts,
    mergedExistingDeltas,
    finalNewProducts,
    addedCount,
    mergedCount,
    actionByAggKey,
  };
};

const getDateOffsetStr = (daysOffset) => {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const formatTaiwanDateTime = (value) => {
  if (!value) return "";
  let dateObj = null;
  if (typeof value === "number") {
    dateObj = new Date(value);
  } else if (typeof value === "string") {
    dateObj = new Date(value);
  } else if (typeof value === "object" && typeof value.toDate === "function") {
    dateObj = value.toDate();
  } else if (value instanceof Date) {
    dateObj = value;
  }
  if (!dateObj || isNaN(dateObj.getTime())) return "";
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Taipei",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(dateObj);
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    const hh = map.hour === "24" ? "00" : map.hour;
    return `${map.year}-${map.month}-${map.day} ${hh}:${map.minute}`;
  } catch (e) {
    const tw = new Date(dateObj.getTime() + 8 * 60 * 60 * 1000);
    return `${tw.getUTCFullYear()}-${String(tw.getUTCMonth() + 1).padStart(2, "0")}-${String(tw.getUTCDate()).padStart(2, "0")} ${String(tw.getUTCHours()).padStart(2, "0")}:${String(tw.getUTCMinutes()).padStart(2, "0")}`;
  }
};

const isValidDateString = (dateStr) => {
  if (typeof dateStr !== "string") return false;
  const trimmed = dateStr.trim();
  const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const d = new Date(year, month - 1, day);
  return (
    d.getFullYear() === year &&
    d.getMonth() === month - 1 &&
    d.getDate() === day
  );
};

const normalizeBarcode = (barcode) => String(barcode || "").trim().toLowerCase();

const normalizeCategory = (category) => (category === "frozen" || category === "冷凍" ? "frozen" : "room_temp");

const buildMergeKey = ({ barcode, expiryDate, location, category }) => {
  return [
    normalizeBarcode(barcode),
    String(expiryDate || "").trim(),
    String(location || "").trim(),
    normalizeCategory(category),
  ].join("|");
};

const buildDeterministicDocId = (mergeKey, name) => {
  const raw = `${mergeKey}|${String(name || "").trim()}`;
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hex = (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  return `imp_${hex}`;
};

const pickEarlierDate = (dateA, dateB) => {
  const validA = isValidDateString(dateA);
  const validB = isValidDateString(dateB);
  if (validA && validB) return dateA <= dateB ? dateA : dateB;
  if (validA) return dateA;
  if (validB) return dateB;
  return dateA || dateB || "";
};

const commitOperationsInChunks = async (db, operations, chunkSize = 400) => {
  let successOps = 0;
  let failedOps = 0;
  const failedChunks = [];
  const errors = [];
  let chunkIndex = 0;
  for (let i = 0; i < operations.length; i += chunkSize) {
    chunkIndex++;
    const chunk = operations.slice(i, i + chunkSize);
    const startItem = i + 1;
    const endItem = i + chunk.length;
    const batch = db.batch();
    chunk.forEach((op) => {
      if (op.type === "set") {
        batch.set(op.ref, op.data, op.options || {});
      } else if (op.type === "update") {
        batch.update(op.ref, op.data);
      } else if (op.type === "delete") {
        batch.delete(op.ref);
      }
    });
    try {
      await batch.commit();
      successOps += chunk.length;
    } catch (err) {
      const reason = err?.message || String(err);
      failedOps += chunk.length;
      errors.push(reason);
      failedChunks.push({
        chunkIndex,
        startItem,
        endItem,
        ops: chunk,
        error: reason,
      });
    }
  }
  return { successOps, failedOps, failedChunks, errors };
};

const firebaseConfig = {
  apiKey: "AIzaSyAWjwBTH3Wsv7ZSkR73W1o8hULF5uiWIws",
  authDomain: "ikea-36103.firebaseapp.com",
  projectId: "ikea-36103",
  storageBucket: "ikea-36103.firebasestorage.app",
  messagingSenderId: "174471808960",
  appId: "1:174471808960:web:27b2c4fff31422ce1bea25",
};

const GAS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbzN9e5Oq11mW3ATcw1cam3U4Ih8PDpmIHnIlCk-x0I0kTCU77EmJgyLo1CK9Z2n-ei-4Q/exec";
const SHARED_SECRET = "IKEA_EXPIRY_SECURE_KEY_2024";

const stores = ["內湖", "新莊", "新店", "小巨蛋", "青埔", "台中", "高雄", "台南"];
const STORE_COLORS = [
  "bg-blue-50 text-blue-800 border-blue-200",
  "bg-emerald-50 text-emerald-800 border-emerald-200",
  "bg-amber-50 text-amber-800 border-amber-200",
  "bg-rose-50 text-rose-800 border-rose-200",
  "bg-purple-50 text-purple-800 border-purple-200",
  "bg-cyan-50 text-cyan-800 border-cyan-200",
  "bg-orange-50 text-orange-800 border-orange-200",
  "bg-indigo-50 text-indigo-800 border-indigo-200", 
];

export default function ExpiryManager() {
  const [lang, setLang] = useState(localStorage.getItem("expiry_lang") || "zh");
  
  const t = (key, params = {}) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS['zh'];
    let val = dict[key];
    if (val === undefined) return key; 
    if (Array.isArray(val)) return val; 
    let text = String(val);
    Object.keys(params).forEach(p => {
        text = text.replace(`{${p}}`, params[p]);
    });
    return text;
  };

  const toggleLang = () => {
    const newLang = lang === "zh" ? "en" : "zh";
    setLang(newLang);
    localStorage.setItem("expiry_lang", newLang);
  };

  const [db, setDb] = useState(null);
  const [useLocalMode, setUseLocalMode] = useState(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [librariesLoaded, setLibrariesLoaded] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null);

  const [auth, setAuth] = useState({ store: null, role: null, empIdInput: "", empId: null, name: null });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(true);
  const [storeUsers, setStoreUsers] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("expiry");
  const [sortOrder, setSortOrder] = useState("asc");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterLocation, setFilterLocation] = useState("all");
  const [filterFloor, setFilterFloor] = useState("all"); 

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [locations, setLocations] = useState([]);
  const [newLocationInput, setNewLocationInput] = useState("");
  const [editingLocationIndex, setEditingLocationIndex] = useState(null);
  const [editingLocationValue, setEditingLocationValue] = useState("");

  const [newEmpId, setNewEmpId] = useState("");
  const [newEmpName, setNewEmpName] = useState("");
  const [newEmpRole, setNewEmpRole] = useState("staff");

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [selectedCalendarDay, setSelectedCalendarDay] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingOriginalQty, setEditingOriginalQty] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const [selectedIds, setSelectedIds] = useState(new Set());

  const [isSplitModalOpen, setIsSplitModalOpen] = useState(false);
  const [splitData, setSplitData] = useState({ sourceId: null, qty: 1, location: "" });

  const defaultForm = {
    barcode: "", name: "", category: "room_temp", location: "",
    receiveDate: getTodayStr(), expiryDate: "", quantity: 1,
    isSoldOut: false, reminderDays: 60, hasSecondReminder: false, reminderDays2: 14,
  };
  const [formData, setFormData] = useState(defaultForm);
  const [isImporting, setIsImporting] = useState(false);
  const [importPreview, setImportPreview] = useState(null);
  const [showAllSkipReasons, setShowAllSkipReasons] = useState(false);
  const [failedImportChunks, setFailedImportChunks] = useState(null);
  const [isRetryingImport, setIsRetryingImport] = useState(false);
  const [isOfflineBannerVisible, setIsOfflineBannerVisible] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [auditLogs, setAuditLogs] = useState([]);
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditHasMore, setAuditHasMore] = useState(false);
  const [auditLastDoc, setAuditLastDoc] = useState(null);
  const [auditStartDate, setAuditStartDate] = useState(() => getDateOffsetStr(-7));
  const [auditEndDate, setAuditEndDate] = useState(() => getTodayStr());
  const [auditEmpFilter, setAuditEmpFilter] = useState("");
  const [auditActionFilter, setAuditActionFilter] = useState("all");
  const [auditKeyword, setAuditKeyword] = useState("");
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [scannerTarget, setScannerTarget] = useState("form");
  const scannerRef = useRef(null);

  const availableFloors = [...new Set(locations.map(loc => {
    const match = loc.match(/^([bB]?\d+(?:樓|[fF])?)/);
    if (match) {
        const prefix = match[1].toUpperCase();
        if (prefix.includes('樓') || prefix.includes('F') || prefix.startsWith('B')) return prefix;
    }
    return null;
  }).filter(Boolean))].sort((a, b) => {
    const numA = parseInt(a.replace(/\D/g, '')) || 0;
    const numB = parseInt(b.replace(/\D/g, '')) || 0;
    const isBA = a.startsWith('B');
    const isBB = b.startsWith('B');
    if (isBA && !isBB) return -1;
    if (!isBA && isBB) return 1;
    return numA - numB;
  });

  useEffect(() => {
    // 使用者決策（2026-12-21）：維持禁止縮放，避免整體版面跑掉，
    // 因此不修改 viewport meta，public/index.html 維持原禁止縮放設定。
    const handleOffline = () => setIsOfflineBannerVisible(true);
    const handleOnline = () => {
      showToast(t('toastOnlineRecovered'), "info");
    };
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    const loadLibs = async () => {
      try {
        await loadScript("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js");
        await loadScript("https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js");
        await loadScript("https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js");
        await loadScript("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore-compat.js");
        await loadScript("https://www.gstatic.com/firebasejs/10.8.0/firebase-auth-compat.js");
        setLibrariesLoaded(true);
      } catch (e) {
        showToast(t('toastLibError'), "error");
      }
    };
    loadLibs();

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  const loadLocalData = (storeName) => {
    setUseLocalMode(true);
    setIsOfflineBannerVisible(true);
    const localProducts = (JSON.parse(localStorage.getItem(`expiry_products_${storeName}`)) || []).map(p => {
        if (p.category === "常溫") return { ...p, category: "room_temp" };
        if (p.category === "冷凍") return { ...p, category: "frozen" };
        return p;
    });
    
    const localSettings = JSON.parse(localStorage.getItem(`expiry_manager_settings_${storeName}`)) || { locations: ["倉庫A", "展示架", "冷藏室", "冷凍庫"] };
    setProducts(localProducts);
    setLocations(localSettings.locations || []);

    let currentUsers = localSettings.users;
    if (!currentUsers || currentUsers.length === 0) {
        currentUsers = [
            { empId: localSettings.customPassword || "8888", name: "系統管理員", role: "admin" },
            { empId: localSettings.staffPassword || "1234", name: "測試員工", role: "staff" }
        ];
    }
    setStoreUsers(currentUsers);
    setLoading(false);
  };

  useEffect(() => {
    if (!librariesLoaded || !auth.store) return;
    
    // 🌟 核心修復 1：切換分店時清空使用者陣列，避免漏洞
    setLoading(true);
    setStoreUsers([]); 

    if (!firebaseConfig.apiKey) return loadLocalData(auth.store);

    let isSubscribed = true;
    let unsubs = []; // 🌟 核心修復 2：移到外層讓 return 抓得到

    try {
      if (!window.firebase.apps.length) window.firebase.initializeApp(firebaseConfig);
      const firestoreDb = window.firebase.firestore();
      const firebaseAuth = window.firebase.auth();

      firebaseAuth.signInAnonymously().then(() => {
        if (!isSubscribed) return;
        setDb(firestoreDb);
        setUseLocalMode(false);
        setIsOfflineBannerVisible(false);
        
        const unsubProducts = firestoreDb
          .collection("stores")
          .doc(auth.store)
          .collection("products")
          .onSnapshot(
            (snapshot) => {
              const productsData = snapshot.docs.map((doc) => {
                let data = doc.data();
                if (data.category === "常溫") data.category = "room_temp";
                if (data.category === "冷凍") data.category = "frozen";
                return { id: doc.id, ...data };
              });
              setProducts(productsData);
              setLoading(false);
            },
            () => loadLocalData(auth.store)
          );
        unsubs.push(unsubProducts);

        const unsubSettings = firestoreDb
          .collection("stores")
          .doc(auth.store)
          .collection("settings")
          .doc("config")
          .onSnapshot((docSnap) => {
            if (docSnap.exists) {
              const data = docSnap.data();
              setLocations(data.locations || ["倉庫A", "展示架", "冷藏室", "冷凍庫"]);
              let currentUsers = data.users;
              if (!currentUsers || currentUsers.length === 0) {
                  currentUsers = [
                      { empId: data.customPassword || "8888", name: "系統管理員", role: "admin" },
                      { empId: data.staffPassword || "1234", name: "測試員工", role: "staff" }
                  ];
              }
              setStoreUsers(currentUsers);
            } else {
              setLocations(["倉庫A", "展示架", "冷藏室", "冷凍庫"]);
              setStoreUsers([
                { empId: "8888", name: "系統管理員", role: "admin" },
                { empId: "1234", name: "測試員工", role: "staff" }
              ]);
            }
          });
        unsubs.push(unsubSettings);
      }).catch(() => {
        // 匿名登入失敗（例如離線）時退回本機模式，避免登入畫面一直卡在載入中
        if (isSubscribed) loadLocalData(auth.store);
      });
    } catch (error) {
      loadLocalData(auth.store);
    }

    return () => {
      isSubscribed = false;
      unsubs.forEach(fn => fn && fn()); // 🌟 確保所有監聽器安全卸載
    };
  }, [librariesLoaded, auth.store]);

  useEffect(() => {
    if (formData.barcode && !editingId) {
      const localMatch = products.find(
        (p) => String(p.barcode).toLowerCase() === String(formData.barcode).toLowerCase()
      );
      if (localMatch) {
        setFormData((prev) => ({
          ...prev,
          name: prev.name || localMatch.name,
          category: localMatch.category,
          location: prev.location || localMatch.location,
          reminderDays: localMatch.reminderDays || 60,
          hasSecondReminder: localMatch.hasSecondReminder || false,
          reminderDays2: localMatch.reminderDays2 || 14,
        }));
        return;
      }
      if (!useLocalMode && db) {
        const safeId = formData.barcode.replace(/\//g, "_");
        db.collection("master_products")
          .doc(safeId)
          .get()
          .then((docSnap) => {
            if (docSnap.exists) {
              const master = docSnap.data();
              setFormData((prev) => ({
                ...prev,
                name: prev.name || master.name,
                category: master.category || prev.category,
                reminderDays: master.reminderDays || 60,
                hasSecondReminder: master.hasSecondReminder || false,
                reminderDays2: master.reminderDays2 || 14,
              }));
            }
          })
          .catch(() => {});
      }
    }
  }, [formData.barcode, db, useLocalMode, editingId, products]);

  const showToast = (message, type = "info") => {
    setToastMessage({ message, type });
    setTimeout(() => setToastMessage(null), 3000);
  };
  const confirmAction = (message, onConfirm) => setConfirmDialog({ message, onConfirm });

  const updateUsersInDb = async (newUsersArray) => {
    setStoreUsers(newUsersArray);
    if (useLocalMode) {
      let localSettings = JSON.parse(localStorage.getItem(`expiry_manager_settings_${auth.store}`)) || {};
      localSettings.users = newUsersArray;
      // 🌟 本地清空舊密碼
      delete localSettings.customPassword;
      delete localSettings.staffPassword;
      localStorage.setItem(`expiry_manager_settings_${auth.store}`, JSON.stringify(localSettings));
    } else if (db && auth.store) {
      // 🌟 核心修復 3：寫入新權限的同時，抹除資料庫舊有的明文密碼欄位
      await db.collection("stores").doc(auth.store).collection("settings").doc("config").set({ 
        users: newUsersArray,
        customPassword: window.firebase.firestore.FieldValue.delete(),
        staffPassword: window.firebase.firestore.FieldValue.delete()
      }, { merge: true });
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loading || storeUsers.length === 0) return showToast(t('loading'), "warning");

    const inputId = auth.empIdInput.trim();
    const matchedUser = storeUsers.find(u => u.empId === inputId);

    if (matchedUser) {
      setAuth((prev) => ({ 
        ...prev, 
        role: matchedUser.role, 
        empId: matchedUser.empId, 
        name: matchedUser.name 
      }));
      setIsLoginModalOpen(false);
      showToast(t('loginSuccess', { 
        name: matchedUser.name || matchedUser.empId, 
        role: matchedUser.role === 'admin' ? t('manager') : t('staff') 
      }), "success");
    } else {
      showToast(t('loginError'), "error");
    }
  };

  const handleLogout = () => {
    setAuth({ store: null, role: null, empIdInput: "", empId: null, name: null });
    setStoreUsers([]); 
    setIsLoginModalOpen(true);
  };

  const getCurrentUserString = () => {
    if (auth.name) return `${auth.name}(${auth.empId})`;
    return auth.empId || (auth.role === "admin" ? "管理員" : "一般員工");
  };

  const getAuditActionLabel = (action) => {
    const map = {
      add: t('auditActionAdd'),
      merge: t('auditActionMerge'),
      edit: t('auditActionEdit'),
      restore: t('auditActionRestore'),
      qty_minus: t('auditActionQtyMinus'),
      mark_sold_out: t('auditActionMarkSoldOut'),
      split: t('auditActionSplit'),
      delete: t('auditActionDelete'),
      bulk_delete: t('auditActionBulkDelete'),
      import: t('auditActionImport'),
      import_retry: t('auditActionImportRetry'),
      location_rename: t('auditActionLocationRename'),
      user_add: t('auditActionUserAdd'),
      user_delete: t('auditActionUserDelete'),
    };
    return map[action] || action;
  };

  const writeAuditLog = async ({
    action,
    productId = "",
    productName = "",
    barcode = "",
    expiryDate = "",
    location = "",
    qtyBefore = null,
    qtyAfter = null,
    note = "",
  }) => {
    if (!auth.store) return;
    const nowMs = Date.now();
    const record = {
      store: auth.store,
      empId: auth.empId || "",
      actor: getCurrentUserString(),
      role: auth.role || "",
      action,
      productId: String(productId || ""),
      productName: String(productName || ""),
      barcode: String(barcode || ""),
      expiryDate: String(expiryDate || ""),
      location: String(location || ""),
      qtyBefore: qtyBefore !== undefined ? qtyBefore : null,
      qtyAfter: qtyAfter !== undefined ? qtyAfter : null,
      note: String(note || ""),
      createdAtMs: nowMs,
      createdAtIso: new Date(nowMs).toISOString(),
    };

    try {
      if (useLocalMode) {
        const key = `expiry_audit_logs_${auth.store}`;
        const cutoffMs = nowMs - AUDIT_RETENTION_DAYS * 24 * 60 * 60 * 1000;
        const existing = JSON.parse(localStorage.getItem(key) || "[]");
        const pruned = existing.filter((item) => (item.createdAtMs || 0) >= cutoffMs);
        pruned.unshift({ id: `local_${nowMs}_${Math.random().toString(36).slice(2, 6)}`, ...record });
        localStorage.setItem(key, JSON.stringify(pruned.slice(0, 2000)));
      } else if (db && auth.store) {
        await db.collection("stores").doc(auth.store).collection("audit_logs").add({
          ...record,
          createdAt: window.firebase.firestore.FieldValue.serverTimestamp(),
        });
      }
    } catch (err) {
      console.error("[AuditLog] write failed:", err);
      showToast(t('auditWriteFailToast'), "warning");
    }
  };

  const cleanupExpiredAuditLogs = async () => {
    if (!auth.store) return;
    const nowMs = Date.now();
    const cutoffMs = nowMs - AUDIT_RETENTION_DAYS * 24 * 60 * 60 * 1000;

    if (useLocalMode) {
      const key = `expiry_audit_logs_${auth.store}`;
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      const pruned = existing.filter((item) => (item.createdAtMs || 0) >= cutoffMs);
      if (pruned.length !== existing.length) {
        localStorage.setItem(key, JSON.stringify(pruned));
      }
      return;
    }

    if (!db) return;
    const throttleKey = `expiry_audit_cleanup_${auth.store}`;
    const lastCleanup = Number(localStorage.getItem(throttleKey) || 0);
    if (nowMs - lastCleanup < 24 * 60 * 60 * 1000) return;

    try {
      const snap = await db
        .collection("stores")
        .doc(auth.store)
        .collection("audit_logs")
        .where("createdAtMs", "<", cutoffMs)
        .limit(200)
        .get();
      if (!snap.empty) {
        const batch = db.batch();
        snap.docs.forEach((doc) => batch.delete(doc.ref));
        await batch.commit();
      }
      localStorage.setItem(throttleKey, String(nowMs));
    } catch (err) {
      console.error("[AuditLog] cleanup failed:", err);
    }
  };

  const fetchAuditLogs = async ({ startStr = auditStartDate, endStr = auditEndDate, loadMore = false } = {}) => {
    if (auth.role !== "admin" || !auth.store) return;
    const minAllowedStart = getDateOffsetStr(-AUDIT_RETENTION_DAYS);
    let effectiveStart = startStr;
    if (!isValidDateString(effectiveStart) || effectiveStart < minAllowedStart) {
      effectiveStart = minAllowedStart;
      setAuditStartDate(minAllowedStart);
      showToast(t('auditDateClamped'), "info");
    }
    const effectiveEnd = isValidDateString(endStr) ? endStr : getTodayStr();
    const startMs = new Date(`${effectiveStart}T00:00:00+08:00`).getTime();
    const endMs = new Date(`${effectiveEnd}T23:59:59.999+08:00`).getTime();

    setAuditLoading(true);
    try {
      if (useLocalMode) {
        const key = `expiry_audit_logs_${auth.store}`;
        const all = JSON.parse(localStorage.getItem(key) || "[]");
        const inRange = all
          .filter((r) => (r.createdAtMs || 0) >= startMs && (r.createdAtMs || 0) <= endMs)
          .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
        const offset = loadMore ? auditLogs.length : 0;
        const page = inRange.slice(offset, offset + 50);
        setAuditLogs(loadMore ? [...auditLogs, ...page] : page);
        setAuditHasMore(offset + page.length < inRange.length);
        setAuditLastDoc(null);
      } else if (db) {
        let query = db
          .collection("stores")
          .doc(auth.store)
          .collection("audit_logs")
          .where("createdAtMs", ">=", startMs)
          .where("createdAtMs", "<=", endMs)
          .orderBy("createdAtMs", "desc")
          .limit(50);

        if (loadMore && auditLastDoc) {
          query = query.startAfter(auditLastDoc);
        }

        const snap = await query.get();
        const rows = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setAuditLogs(loadMore ? [...auditLogs, ...rows] : rows);
        setAuditLastDoc(snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null);
        setAuditHasMore(snap.docs.length === 50);
      }
    } catch (err) {
      console.error("[AuditLog] fetch failed:", err);
      showToast(t('toastOpFailed', { reason: err?.message || String(err) }), "error");
    } finally {
      setAuditLoading(false);
    }
  };

  const getExpiryStatus = (
    expiryDate, reminderDays = 60, hasSecondReminder = false, reminderDays2 = 14
  ) => {
    if (!isValidDateString(expiryDate)) {
      return {
        status: "invalid",
        label: t('statusInvalid'),
        color: "text-white",
        bg: "bg-purple-700",
        bgBar: "bg-purple-600",
        border: "border-purple-400",
        days: null,
      };
    }
    const today = new Date(getTodayStr());
    const expDate = new Date(expiryDate);
    const diffDays = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));
    const dangerThreshold = hasSecondReminder ? reminderDays2 : Math.ceil(reminderDays / 2);

    if (diffDays < 0) return { status: "expired", label: t('statusExpired'), color: "text-red-600", bg: "bg-red-50", bgBar: "bg-red-400", border: "border-red-200", days: Math.abs(diffDays) };
    if (diffDays <= dangerThreshold) return { status: "danger", label: t('statusDanger'), color: "text-red-600", bg: "bg-red-50", bgBar: "bg-red-400", border: "border-red-200", days: diffDays };
    if (diffDays <= reminderDays) return { status: "warning", label: t('statusWarning'), color: "text-orange-600", bg: "bg-orange-50", bgBar: "bg-orange-400", border: "border-orange-200", days: diffDays };
    return { status: "safe", label: t('statusSafe'), color: "text-green-600", bg: "bg-green-50", bgBar: "bg-green-400", border: "border-green-200", days: diffDays };
  };

  const syncSnapshotToGoogleSheets = async (productsToSync) => {
    const activeProducts = productsToSync.filter(p => !p.isSoldOut && p.quantity > 0);
    const payload = {
      secret: SHARED_SECRET,
      action: "bulk_sync",
      store: auth.store,
      items: activeProducts.map((p) => ({
        name: p.name, barcode: p.barcode || "", category: p.category || "room_temp",
        expiryDate: p.expiryDate, receiveDate: p.receiveDate || "",
        store: auth.store, quantity: p.quantity, location: p.location || "未指定",
        reminderDays: p.reminderDays !== undefined ? p.reminderDays : 60,
        hasSecondReminder: p.hasSecondReminder || false,
        reminderDays2: p.reminderDays2 !== undefined ? p.reminderDays2 : 14,
      })),
    };
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      return { sent: true, verified: false };
    } catch (err) {
      return { sent: false, error: err };
    }
  };

  const handleBulkSyncToSheet = async () => {
    if (auth.role !== "admin") return;
    setIsSyncing(true);
    showToast(t('syncing'), "info");
    const result = await syncSnapshotToGoogleSheets(products);
    if (result.sent) {
      showToast(t('toastSyncSentUnverified'), "info");
    } else {
      showToast(t('toastSyncFailed', { reason: formatFriendlyError(result.error, t) }), "error");
    }
    setIsSyncing(false);
  };

  const handleStartScanner = (target) => {
    if (!window.Html5Qrcode) return showToast(t('loading'), "warning");
    setScannerTarget(target);
    setIsScannerOpen(true);

    setTimeout(() => {
      try {
        const html5QrCode = new window.Html5Qrcode("reader", {
          formatsToSupport: [
            window.Html5QrcodeSupportedFormats.EAN_13, window.Html5QrcodeSupportedFormats.EAN_8,
            window.Html5QrcodeSupportedFormats.CODE_128, window.Html5QrcodeSupportedFormats.UPC_A, window.Html5QrcodeSupportedFormats.UPC_E,
          ],
        });
        scannerRef.current = html5QrCode;
        const boxWidth = Math.min(window.innerWidth - 40, 300);
        const boxHeight = Math.floor(boxWidth * 0.6);

        html5QrCode
          .start(
            { facingMode: "environment" },
            { fps: 15, qrbox: { width: boxWidth, height: boxHeight }, disableFlip: true, experimentalFeatures: { useBarCodeDetectorIfSupported: true } },
            (decodedText) => {
              if (target === "form") setFormData((prev) => ({ ...prev, barcode: decodedText }));
              else if (target === "search") setSearchQuery(decodedText);
              handleStopScanner();
            },
            () => {}
          ).catch((err) => {
            showToast(`${t('cameraError')}: ${err?.message || err}`, "error");
            handleStopScanner();
          });
      } catch (err) {
        showToast(`${t('cameraError')}: ${err?.message || err}`, "error");
        handleStopScanner();
      }
    }, 300);
  };

  const handleStopScanner = () => {
    if (scannerRef.current) {
      try {
        scannerRef.current.stop().then(() => {
            scannerRef.current.clear();
            scannerRef.current = null;
            setIsScannerOpen(false);
          }).catch(() => {
            scannerRef.current = null;
            setIsScannerOpen(false);
          });
      } catch (err) {
        scannerRef.current = null;
        setIsScannerOpen(false);
      }
    } else {
      setIsScannerOpen(false);
    }
  };

  const handleEdit = (product) => {
    setFormData(product);
    setEditingId(product.id);
    setEditingOriginalQty(Number(product.quantity) || 0);
    setIsModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setEditingOriginalQty(null);
    setFormData(defaultForm);
  };

  const handleEditLocationSubmit = async (locToEdit, newLocStr) => {
    const newLoc = newLocStr.trim();
    if (!newLoc) return showToast(t('toastLocEmpty'), "error");
    if (newLoc === locToEdit) return setEditingLocationIndex(null);
    if (locations.includes(newLoc)) return showToast(t('toastLocExists'), "error");

    const updatedLocations = locations.map(l => l === locToEdit ? newLoc : l);

    try {
      if (useLocalMode) {
        setLocations(updatedLocations);
        let localSettings = JSON.parse(localStorage.getItem(`expiry_manager_settings_${auth.store}`)) || {};
        localSettings.locations = updatedLocations;
        localStorage.setItem(`expiry_manager_settings_${auth.store}`, JSON.stringify(localSettings));
        
        let changed = false;
        const updatedProducts = products.map((p) => {
          if (p.location === locToEdit) { changed = true; return { ...p, location: newLoc }; }
          return p;
        });
        if (changed) {
          setProducts(updatedProducts);
          localStorage.setItem(`expiry_products_${auth.store}`, JSON.stringify(updatedProducts));
          syncSnapshotToGoogleSheets(updatedProducts);
        }
        writeAuditLog({
          action: "location_rename",
          location: newLoc,
          note: `${locToEdit} → ${newLoc}（影響 ${products.filter((p) => p.location === locToEdit).length} 筆）`,
        });
        setEditingLocationIndex(null);
        showToast(t('toastLocUpdated'), "success");
      } else if (db && auth.store) {
        const productsToUpdate = products.filter((p) => p.location === locToEdit);
        const ops = [
          {
            type: "set",
            ref: db.collection("stores").doc(auth.store).collection("settings").doc("config"),
            data: { locations: updatedLocations },
            options: { merge: true },
          },
          ...productsToUpdate.map((p) => ({
            type: "update",
            ref: db.collection("stores").doc(auth.store).collection("products").doc(p.id),
            data: { location: newLoc },
          })),
        ];
        const { successOps, failedOps } = await commitOperationsInChunks(db, ops, 400);
        if (failedOps > 0) {
          showToast(t('toastBatchResult', { success: successOps, failed: failedOps }), "error");
        } else {
          setLocations(updatedLocations);
          if (productsToUpdate.length > 0) {
            const updatedProducts = products.map((p) => (p.location === locToEdit ? { ...p, location: newLoc } : p));
            setProducts(updatedProducts);
            syncSnapshotToGoogleSheets(updatedProducts);
          }
          writeAuditLog({
            action: "location_rename",
            location: newLoc,
            note: `${locToEdit} → ${newLoc}（影響 ${productsToUpdate.length} 筆）`,
          });
          setEditingLocationIndex(null);
          showToast(t('toastLocUpdated'), "success");
        }
      }
    } catch (err) {
      showToast(`${t('toastLocUpdateError')}: ${err?.message || err}`, "error");
    }
  };

  const executeSaveProduct = async (dataToSave, { forceOverwriteQty = false } = {}) => {
    let updatedProducts = [...products];
    const incomingKey = buildMergeKey(dataToSave);
    const normBarcode = normalizeBarcode(dataToSave.barcode);

    const sameBarcodeDifferentName = !editingId && normBarcode
      ? products.find((p) => normalizeBarcode(p.barcode) === normBarcode && String(p.name || "").trim() !== dataToSave.name)
      : null;

    let toastMsg = editingId ? t('toastEditSuccess') : t('toastAddSuccess');
    let toastType = "success";
    let auditPayload = null;
    const prevProduct = editingId ? products.find((p) => p.id === editingId) : null;

    const buildEditNote = (before, after) => {
      if (!before) return "";
      const diffs = [];
      if (before.expiryDate !== after.expiryDate) diffs.push(`效期:${before.expiryDate || "—"}→${after.expiryDate}`);
      if (before.location !== after.location) diffs.push(`地點:${before.location || "未指定"}→${after.location || "未指定"}`);
      if (before.name !== after.name) diffs.push(`品名:${before.name}→${after.name}`);
      return diffs.join("；");
    };

    try {
      if (useLocalMode) {
        if (editingId) {
          updatedProducts = updatedProducts.map((p) => p.id === editingId ? { ...dataToSave, id: editingId } : p);
          const wasSoldOut = Boolean(prevProduct?.isSoldOut) || (Number(prevProduct?.quantity) || 0) <= 0;
          const isRestored = wasSoldOut && dataToSave.quantity > 0;
          auditPayload = {
            action: isRestored ? "restore" : "edit",
            productId: editingId,
            productName: dataToSave.name,
            barcode: dataToSave.barcode,
            expiryDate: dataToSave.expiryDate,
            location: dataToSave.location,
            qtyBefore: Number(prevProduct?.quantity) || 0,
            qtyAfter: dataToSave.quantity,
            note: buildEditNote(prevProduct, dataToSave),
          };
        } else {
          const existingIdx = updatedProducts.findIndex(
            (p) => buildMergeKey(p) === incomingKey && String(p.name || "").trim() === dataToSave.name
          );
          if (existingIdx >= 0) {
            const target = updatedProducts[existingIdx];
            const prevQty = Number(target.quantity) || 0;
            const mergedQty = prevQty + dataToSave.quantity;
            const earlierReceive = pickEarlierDate(target.receiveDate, dataToSave.receiveDate);
            const reminderChanged =
              Number(target.reminderDays) !== dataToSave.reminderDays ||
              Boolean(target.hasSecondReminder) !== Boolean(dataToSave.hasSecondReminder) ||
              (dataToSave.hasSecondReminder && Number(target.reminderDays2) !== dataToSave.reminderDays2);

            updatedProducts[existingIdx] = {
              ...target,
              quantity: mergedQty,
              isSoldOut: mergedQty <= 0,
              receiveDate: earlierReceive,
              reminderDays: dataToSave.reminderDays,
              hasSecondReminder: dataToSave.hasSecondReminder,
              reminderDays2: dataToSave.reminderDays2,
              updatedAt: dataToSave.updatedAt,
              lastUpdatedBy: dataToSave.lastUpdatedBy,
            };
            toastMsg = reminderChanged
              ? t('toastMergeReminderUpdated', { qty: mergedQty })
              : t('toastMergeSuccess', { qty: mergedQty });
            auditPayload = {
              action: "merge",
              productId: target.id,
              productName: dataToSave.name,
              barcode: dataToSave.barcode,
              expiryDate: dataToSave.expiryDate,
              location: dataToSave.location,
              qtyBefore: prevQty,
              qtyAfter: mergedQty,
              note: `合併 +${dataToSave.quantity}`,
            };
          } else {
            const newId = Date.now().toString();
            updatedProducts.push({ ...dataToSave, id: newId });
            if (sameBarcodeDifferentName) {
              toastMsg = t('toastNameMismatchWarning', { existingName: sameBarcodeDifferentName.name });
              toastType = "warning";
            }
            auditPayload = {
              action: "add",
              productId: newId,
              productName: dataToSave.name,
              barcode: dataToSave.barcode,
              expiryDate: dataToSave.expiryDate,
              location: dataToSave.location,
              qtyBefore: 0,
              qtyAfter: dataToSave.quantity,
              note: "新增批次",
            };
          }
        }
        setProducts(updatedProducts);
        localStorage.setItem(`expiry_products_${auth.store}`, JSON.stringify(updatedProducts));
        syncSnapshotToGoogleSheets(updatedProducts);
      } else if (db && auth.store) {
        const productsCol = db.collection("stores").doc(auth.store).collection("products");

        if (editingId) {
          const docRef = productsCol.doc(editingId);
          const txResult = await db.runTransaction(async (tx) => {
            const snap = await tx.get(docRef);
            if (!snap.exists) {
              return { notFound: true };
            }
            const serverData = snap.data();
            const serverQty = Number(serverData.quantity) || 0;
            if (!forceOverwriteQty && editingOriginalQty !== null && serverQty !== editingOriginalQty) {
              return { conflict: true, serverQty };
            }
            tx.update(docRef, dataToSave);
            return { ok: true, serverData, serverQty };
          });

          if (txResult.notFound) {
            return showToast(t('toastOpFailed', { reason: "資料已不存在" }), "error");
          }
          if (txResult.conflict) {
            confirmAction(
              t('confirmQtyConflict', {
                serverQty: txResult.serverQty,
                originalQty: editingOriginalQty,
                newQty: dataToSave.quantity,
              }),
              () => {
                setEditingOriginalQty(txResult.serverQty);
                executeSaveProduct(dataToSave, { forceOverwriteQty: true });
              }
            );
            return;
          }
          updatedProducts = updatedProducts.map((p) => p.id === editingId ? { ...dataToSave, id: editingId } : p);
          const wasSoldOut = Boolean(txResult.serverData?.isSoldOut) || txResult.serverQty <= 0;
          const isRestored = wasSoldOut && dataToSave.quantity > 0;
          auditPayload = {
            action: isRestored ? "restore" : "edit",
            productId: editingId,
            productName: dataToSave.name,
            barcode: dataToSave.barcode,
            expiryDate: dataToSave.expiryDate,
            location: dataToSave.location,
            qtyBefore: txResult.serverQty,
            qtyAfter: dataToSave.quantity,
            note: buildEditNote(txResult.serverData || prevProduct, dataToSave),
          };
        } else {
          const existingIdx = products.findIndex(
            (p) => buildMergeKey(p) === incomingKey && String(p.name || "").trim() === dataToSave.name
          );
          if (existingIdx >= 0) {
            const target = products[existingIdx];
            const targetRef = productsCol.doc(target.id);
            const txResult = await db.runTransaction(async (tx) => {
              const snap = await tx.get(targetRef);
              if (!snap.exists) {
                tx.set(targetRef, dataToSave);
                return { prevQty: 0, mergedQty: dataToSave.quantity, reminderChanged: false, earlierReceive: dataToSave.receiveDate };
              }
              const latest = snap.data();
              const prevQty = Number(latest.quantity) || 0;
              const mergedQty = prevQty + dataToSave.quantity;
              const earlierReceive = pickEarlierDate(latest.receiveDate, dataToSave.receiveDate);
              const reminderChanged =
                Number(latest.reminderDays) !== dataToSave.reminderDays ||
                Boolean(latest.hasSecondReminder) !== Boolean(dataToSave.hasSecondReminder) ||
                (dataToSave.hasSecondReminder && Number(latest.reminderDays2) !== dataToSave.reminderDays2);

              tx.update(targetRef, {
                quantity: mergedQty,
                isSoldOut: mergedQty <= 0,
                receiveDate: earlierReceive,
                reminderDays: dataToSave.reminderDays,
                hasSecondReminder: dataToSave.hasSecondReminder,
                reminderDays2: dataToSave.reminderDays2,
                updatedAt: dataToSave.updatedAt,
                lastUpdatedBy: dataToSave.lastUpdatedBy,
              });
              return { prevQty, mergedQty, reminderChanged, earlierReceive };
            });

            updatedProducts[existingIdx] = {
              ...target,
              quantity: txResult.mergedQty,
              isSoldOut: txResult.mergedQty <= 0,
              receiveDate: txResult.earlierReceive,
              reminderDays: dataToSave.reminderDays,
              hasSecondReminder: dataToSave.hasSecondReminder,
              reminderDays2: dataToSave.reminderDays2,
              updatedAt: dataToSave.updatedAt,
              lastUpdatedBy: dataToSave.lastUpdatedBy,
            };
            toastMsg = txResult.reminderChanged
              ? t('toastMergeReminderUpdated', { qty: txResult.mergedQty })
              : t('toastMergeSuccess', { qty: txResult.mergedQty });
            auditPayload = {
              action: "merge",
              productId: target.id,
              productName: dataToSave.name,
              barcode: dataToSave.barcode,
              expiryDate: dataToSave.expiryDate,
              location: dataToSave.location,
              qtyBefore: txResult.prevQty,
              qtyAfter: txResult.mergedQty,
              note: `合併 +${dataToSave.quantity}`,
            };
          } else {
            const newRef = productsCol.doc();
            await newRef.set(dataToSave);
            updatedProducts.push({ ...dataToSave, id: newRef.id });
            if (sameBarcodeDifferentName) {
              toastMsg = t('toastNameMismatchWarning', { existingName: sameBarcodeDifferentName.name });
              toastType = "warning";
            }
            auditPayload = {
              action: "add",
              productId: newRef.id,
              productName: dataToSave.name,
              barcode: dataToSave.barcode,
              expiryDate: dataToSave.expiryDate,
              location: dataToSave.location,
              qtyBefore: 0,
              qtyAfter: dataToSave.quantity,
              note: "新增批次",
            };
          }
        }

        if (dataToSave.barcode && !sameBarcodeDifferentName) {
          await db.collection("master_products").doc(dataToSave.barcode.replace(/\//g, "_")).set(
            {
              name: dataToSave.name,
              category: dataToSave.category,
              reminderDays: dataToSave.reminderDays,
              hasSecondReminder: dataToSave.hasSecondReminder,
              reminderDays2: dataToSave.reminderDays2,
              updatedAt: dataToSave.updatedAt,
            },
            { merge: true }
          );
        }
        syncSnapshotToGoogleSheets(updatedProducts);
      }

      if (auditPayload) {
        writeAuditLog(auditPayload);
      }
      showToast(toastMsg, toastType);
      closeModal();
    } catch (err) {
      showToast(t('toastOpFailed', { reason: err?.message || String(err) }), "error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = String(formData.name || "").trim();
    const trimmedBarcode = String(formData.barcode || "").trim();
    const receiveDate = String(formData.receiveDate || "").trim();
    const expiryDate = String(formData.expiryDate || "").trim();
    const qtyNum = Number(formData.quantity);
    const rDays1 = Number(formData.reminderDays);
    const rDays2 = Number(formData.reminderDays2);

    if (!trimmedName) return showToast(t('toastValidationNameEmpty'), "error");
    if (!isValidDateString(receiveDate)) return showToast(t('toastValidationReceiveInvalid'), "error");
    if (!isValidDateString(expiryDate)) return showToast(t('toastValidationExpiryInvalid'), "error");
    if (expiryDate < receiveDate) return showToast(t('toastValidationExpiryBeforeReceive'), "error");

    if (formData.quantity === "" || !Number.isInteger(qtyNum) || qtyNum < 0) {
      return showToast(t('toastValidationQtyInvalid'), "error");
    }
    if (!editingId && qtyNum <= 0) {
      return showToast(t('toastValidationQtyPositive'), "error");
    }

    if (formData.reminderDays === "" || !Number.isInteger(rDays1) || rDays1 < 0 || rDays1 > 365) {
      return showToast(t('toastValidationReminderRange'), "error");
    }
    if (formData.hasSecondReminder) {
      if (formData.reminderDays2 === "" || !Number.isInteger(rDays2) || rDays2 < 0 || rDays2 > 365 || rDays2 >= rDays1) {
        return showToast(t('toastValidationReminder2Invalid'), "error");
      }
    }

    if (locations.length > 0 && !String(formData.location || "").trim()) {
      return showToast(t('toastValidationLocationRequired'), "error");
    }

    const currentUserStr = getCurrentUserString();
    const isLocationChanged = editingId
      ? formData.location !== products.find(p => p.id === editingId)?.location
      : true;

    const dataToSave = {
      ...formData,
      name: trimmedName,
      barcode: trimmedBarcode,
      category: normalizeCategory(formData.category),
      location: String(formData.location || "").trim(),
      receiveDate,
      expiryDate,
      quantity: qtyNum,
      isSoldOut: qtyNum <= 0,
      reminderDays: rDays1,
      hasSecondReminder: Boolean(formData.hasSecondReminder),
      reminderDays2: formData.hasSecondReminder ? rDays2 : rDays2,
      updatedAt: new Date().toISOString(),
      locationUpdatedAt: isLocationChanged
        ? new Date().toISOString()
        : (products.find(p => p.id === editingId)?.locationUpdatedAt || new Date().toISOString()),
      lastUpdatedBy: currentUserStr,
    };

    const runWithExpiredCheck = () => {
      if (expiryDate < getTodayStr()) {
        confirmAction(t('confirmExpiredProduct', { date: expiryDate }), () => {
          executeSaveProduct(dataToSave);
        });
      } else {
        executeSaveProduct(dataToSave);
      }
    };

    if (editingId && qtyNum === 0) {
      confirmAction(t('confirmEditZeroSoldOut'), runWithExpiredCheck);
    } else {
      runWithExpiredCheck();
    }
  };

  const handleSplitSubmit = async (e) => {
    e.preventDefault();
    const source = products.find((p) => p.id === splitData.sourceId);
    if (!source) return;

    const moveQty = Number(splitData.qty);
    if (!Number.isInteger(moveQty) || moveQty <= 0 || moveQty >= source.quantity) return showToast(t('toastSplitQtyError'), "error");
    if (!splitData.location) return showToast(t('toastSplitLocError'), "error");
    if (splitData.location === source.location) return showToast(t('toastSplitSameLocError'), "error");

    const currentUserStr = getCurrentUserString();
    const nowStr = new Date().toISOString();
    const destMergeKey = buildMergeKey({
      barcode: source.barcode,
      expiryDate: source.expiryDate,
      location: splitData.location,
      category: source.category,
    });

    const existingDestIdx = products.findIndex(
      (p) => buildMergeKey(p) === destMergeKey && String(p.name || "").trim() === String(source.name || "").trim()
    );

    if (useLocalMode) {
      const prevSourceQty = Number(source.quantity) || 0;
      const nextSourceQty = prevSourceQty - moveQty;
      const updatedSource = { ...source, quantity: nextSourceQty, isSoldOut: nextSourceQty <= 0, updatedAt: nowStr, lastUpdatedBy: currentUserStr };
      let updatedProducts = products.map((p) => p.id === source.id ? updatedSource : p);
      let nextDestQty = moveQty;
      if (existingDestIdx >= 0) {
        const dest = updatedProducts[existingDestIdx];
        nextDestQty = (Number(dest.quantity) || 0) + moveQty;
        updatedProducts[existingDestIdx] = {
          ...dest,
          quantity: nextDestQty,
          isSoldOut: false,
          receiveDate: pickEarlierDate(dest.receiveDate, source.receiveDate),
          updatedAt: nowStr,
          lastUpdatedBy: currentUserStr,
        };
      } else {
        const newDestProductData = { ...source };
        delete newDestProductData.id;
        newDestProductData.quantity = moveQty;
        newDestProductData.isSoldOut = false;
        newDestProductData.location = splitData.location;
        newDestProductData.updatedAt = nowStr;
        newDestProductData.locationUpdatedAt = nowStr;
        newDestProductData.lastUpdatedBy = currentUserStr;
        updatedProducts.push({ ...newDestProductData, id: Date.now().toString() + Math.random().toString(36).substr(2, 5) });
      }
      setProducts(updatedProducts);
      localStorage.setItem(`expiry_products_${auth.store}`, JSON.stringify(updatedProducts));
      syncSnapshotToGoogleSheets(updatedProducts);
      writeAuditLog({
        action: "split",
        productId: source.id,
        productName: source.name,
        barcode: source.barcode,
        expiryDate: source.expiryDate,
        location: `${source.location || "未指定"} → ${splitData.location}`,
        qtyBefore: prevSourceQty,
        qtyAfter: nextSourceQty,
        note: `移出 ${moveQty}（來源剩 ${nextSourceQty}，目標共 ${nextDestQty}）`,
      });
      showToast(t('toastSplitSuccess'), "success");
      setIsSplitModalOpen(false);
    } else if (db && auth.store) {
      try {
        const productsCol = db.collection("stores").doc(auth.store).collection("products");
        const sourceRef = productsCol.doc(source.id);
        const destDocId = existingDestIdx >= 0
          ? products[existingDestIdx].id
          : buildDeterministicDocId(destMergeKey, source.name);
        const destRef = productsCol.doc(destDocId);

        const txResult = await db.runTransaction(async (tx) => {
          const sourceSnap = await tx.get(sourceRef);
          if (!sourceSnap.exists) {
            return { error: "NOT_FOUND" };
          }
          const latestSourceQty = Number(sourceSnap.data().quantity) || 0;
          if (latestSourceQty <= moveQty) {
            return { error: "INSUFFICIENT", latestQty: latestSourceQty };
          }

          const destSnap = await tx.get(destRef);

          const nextSourceQty = latestSourceQty - moveQty;
          tx.update(sourceRef, {
            quantity: nextSourceQty,
            isSoldOut: nextSourceQty <= 0,
            updatedAt: nowStr,
            lastUpdatedBy: currentUserStr,
          });

          let nextDestQty = moveQty;
          if (destSnap.exists) {
            const latestDest = destSnap.data();
            nextDestQty = (Number(latestDest.quantity) || 0) + moveQty;
            tx.update(destRef, {
              quantity: nextDestQty,
              isSoldOut: false,
              receiveDate: pickEarlierDate(latestDest.receiveDate, source.receiveDate),
              updatedAt: nowStr,
              lastUpdatedBy: currentUserStr,
            });
          } else {
            const newDestProductData = { ...source };
            delete newDestProductData.id;
            newDestProductData.quantity = moveQty;
            newDestProductData.isSoldOut = false;
            newDestProductData.location = splitData.location;
            newDestProductData.updatedAt = nowStr;
            newDestProductData.locationUpdatedAt = nowStr;
            newDestProductData.lastUpdatedBy = currentUserStr;
            tx.set(destRef, newDestProductData);
          }
          return { ok: true, prevSourceQty: latestSourceQty, nextSourceQty, nextDestQty };
        });

        if (txResult.error === "INSUFFICIENT") {
          return showToast(t('toastSplitInsufficientQty', { qty: txResult.latestQty }), "error");
        }
        if (txResult.error === "NOT_FOUND") {
          return showToast(t('toastOpFailed', { reason: "來源資料不存在" }), "error");
        }

        writeAuditLog({
          action: "split",
          productId: source.id,
          productName: source.name,
          barcode: source.barcode,
          expiryDate: source.expiryDate,
          location: `${source.location || "未指定"} → ${splitData.location}`,
          qtyBefore: txResult.prevSourceQty,
          qtyAfter: txResult.nextSourceQty,
          note: `移出 ${moveQty}（來源剩 ${txResult.nextSourceQty}，目標共 ${txResult.nextDestQty}）`,
        });
        showToast(t('toastSplitSuccess'), "success");
        setIsSplitModalOpen(false);
      } catch (err) {
        showToast(t('toastOpFailed', { reason: err?.message || String(err) }), "error");
      }
    }
  };

  const handleQuantityMinus = async (product) => {
    const currentUserStr = getCurrentUserString();
    const nowStr = new Date().toISOString();

    if (useLocalMode) {
      const currentQty = Number(product.quantity) || 0;
      const nextQty = Math.max(0, currentQty - 1);
      const nextSoldOut = nextQty === 0;
      const updatedProduct = { ...product, quantity: nextQty, isSoldOut: nextSoldOut, updatedAt: nowStr, lastUpdatedBy: currentUserStr };
      const newProductsList = products.map((p) => p.id === product.id ? updatedProduct : p);
      setProducts(newProductsList);
      localStorage.setItem(`expiry_products_${auth.store}`, JSON.stringify(newProductsList));
      syncSnapshotToGoogleSheets(newProductsList);
      writeAuditLog({
        action: "qty_minus",
        productId: product.id,
        productName: product.name,
        barcode: product.barcode,
        expiryDate: product.expiryDate,
        location: product.location,
        qtyBefore: currentQty,
        qtyAfter: nextQty,
        note: nextSoldOut ? "扣至 0 並標記售完" : "",
      });
      if (nextSoldOut) showToast(t('toastMarkSoldOut', { name: product.name }), "success");
    } else if (db && auth.store) {
      try {
        const docRef = db.collection("stores").doc(auth.store).collection("products").doc(product.id);
        const txResult = await db.runTransaction(async (tx) => {
          const snap = await tx.get(docRef);
          if (!snap.exists) return null;
          const latestQty = Number(snap.data().quantity) || 0;
          const nextQty = Math.max(0, latestQty - 1);
          const nextSoldOut = nextQty === 0;
          tx.update(docRef, {
            quantity: nextQty,
            isSoldOut: nextSoldOut,
            updatedAt: nowStr,
            lastUpdatedBy: currentUserStr,
          });
          return { latestQty, nextQty, nextSoldOut };
        });
        if (txResult) {
          writeAuditLog({
            action: "qty_minus",
            productId: product.id,
            productName: product.name,
            barcode: product.barcode,
            expiryDate: product.expiryDate,
            location: product.location,
            qtyBefore: txResult.latestQty,
            qtyAfter: txResult.nextQty,
            note: txResult.nextSoldOut ? "扣至 0 並標記售完" : "",
          });
          if (txResult.nextSoldOut) {
            showToast(t('toastMarkSoldOut', { name: product.name }), "success");
          }
        }
      } catch (err) {
        showToast(t('toastOpFailed', { reason: err?.message || String(err) }), "error");
      }
    }
  };

  const handleMarkSoldOut = async (product) => {
    const currentUserStr = getCurrentUserString();
    const nowStr = new Date().toISOString();

    if (useLocalMode) {
      const prevQty = Number(product.quantity) || 0;
      const updatedProduct = { ...product, quantity: 0, isSoldOut: true, updatedAt: nowStr, lastUpdatedBy: currentUserStr };
      const newProductsList = products.map((p) => p.id === product.id ? updatedProduct : p);
      setProducts(newProductsList);
      localStorage.setItem(`expiry_products_${auth.store}`, JSON.stringify(newProductsList));
      syncSnapshotToGoogleSheets(newProductsList);
      writeAuditLog({
        action: "mark_sold_out",
        productId: product.id,
        productName: product.name,
        barcode: product.barcode,
        expiryDate: product.expiryDate,
        location: product.location,
        qtyBefore: prevQty,
        qtyAfter: 0,
      });
      showToast(t('toastMarkSoldOut', { name: product.name }), "success");
    } else if (db && auth.store) {
      try {
        const docRef = db.collection("stores").doc(auth.store).collection("products").doc(product.id);
        const prevQty = await db.runTransaction(async (tx) => {
          const snap = await tx.get(docRef);
          if (!snap.exists) return null;
          const latestQty = Number(snap.data().quantity) || 0;
          tx.update(docRef, {
            quantity: 0,
            isSoldOut: true,
            updatedAt: nowStr,
            lastUpdatedBy: currentUserStr,
          });
          return latestQty;
        });
        if (prevQty !== null) {
          writeAuditLog({
            action: "mark_sold_out",
            productId: product.id,
            productName: product.name,
            barcode: product.barcode,
            expiryDate: product.expiryDate,
            location: product.location,
            qtyBefore: prevQty,
            qtyAfter: 0,
          });
        }
        showToast(t('toastMarkSoldOut', { name: product.name }), "success");
      } catch (err) {
        showToast(t('toastOpFailed', { reason: err?.message || String(err) }), "error");
      }
    }
  };

  const handleDelete = (id) => {
    if (auth.role !== "admin") return showToast(t('toastNoPermission'), "error");
    const target = products.find((p) => p.id === id);
    confirmAction(t('deleteConfirm'), async () => {
      try {
        let updatedProducts = products.filter((p) => p.id !== id);
        if (useLocalMode) {
          setProducts(updatedProducts);
          localStorage.setItem(`expiry_products_${auth.store}`, JSON.stringify(updatedProducts));
        } else if (db) {
          await db.collection("stores").doc(auth.store).collection("products").doc(id).delete();
        }
        setSelectedIds((prev) => { const next = new Set(prev); next.delete(id); return next; });
        syncSnapshotToGoogleSheets(updatedProducts);
        if (target) {
          writeAuditLog({
            action: "delete",
            productId: target.id,
            productName: target.name,
            barcode: target.barcode,
            expiryDate: target.expiryDate,
            location: target.location,
            qtyBefore: Number(target.quantity) || 0,
            qtyAfter: 0,
          });
        }
        showToast(t('toastDeleted'));
      } catch (err) {
        showToast(t('toastOpFailed', { reason: err?.message || String(err) }), "error");
      }
    });
  };

  const handleBulkDelete = () => {
    if (auth.role !== "admin") return showToast(t('toastNoPermission'), "error");
    if (selectedIds.size === 0) return;
    const idsToDelete = Array.from(selectedIds);
    const targetsToDelete = products.filter((p) => selectedIds.has(p.id));
    const namesPreview = targetsToDelete.slice(0, 10).map((p) => p.name).join("、");
    const bulkNote = targetsToDelete.length > 10
      ? `共 ${targetsToDelete.length} 筆：${namesPreview}...（其餘 ${targetsToDelete.length - 10} 筆已截斷）`
      : `共 ${targetsToDelete.length} 筆：${namesPreview}`;

    confirmAction(t('bulkDeleteConfirm', { count: idsToDelete.length }), async () => {
      try {
        let updatedProducts = products.filter((p) => !selectedIds.has(p.id));
        if (useLocalMode) {
          setProducts(updatedProducts);
          localStorage.setItem(`expiry_products_${auth.store}`, JSON.stringify(updatedProducts));
          setSelectedIds(new Set());
          syncSnapshotToGoogleSheets(updatedProducts);
          writeAuditLog({
            action: "bulk_delete",
            productName: `批次刪除 (${idsToDelete.length} 筆)`,
            note: bulkNote,
          });
          showToast(t('toastBulkDeleted', { count: idsToDelete.length }));
        } else if (db && auth.store) {
          const ops = idsToDelete.map((id) => ({
            type: "delete",
            ref: db.collection("stores").doc(auth.store).collection("products").doc(id),
          }));
          const { successOps, failedOps } = await commitOperationsInChunks(db, ops, 400);
          setSelectedIds(new Set());
          if (failedOps > 0) {
            writeAuditLog({
              action: "bulk_delete",
              productName: `批次刪除 (成功 ${successOps} / 失敗 ${failedOps})`,
              note: bulkNote,
            });
            showToast(t('toastBatchResult', { success: successOps, failed: failedOps }), "error");
          } else {
            syncSnapshotToGoogleSheets(updatedProducts);
            writeAuditLog({
              action: "bulk_delete",
              productName: `批次刪除 (${successOps} 筆)`,
              note: bulkNote,
            });
            showToast(t('toastBulkDeleted', { count: successOps }));
          }
        }
      } catch (err) {
        showToast(t('toastOpFailed', { reason: err?.message || String(err) }), "error");
      }
    });
  };

  const formatExcelDate = (val) => {
    if (val === undefined || val === null || val === "") return "";
    let result = "";
    if (val instanceof Date) {
      if (isNaN(val.getTime())) return "";
      result = `${val.getFullYear()}-${String(val.getMonth() + 1).padStart(2, "0")}-${String(val.getDate()).padStart(2, "0")}`;
    } else if (typeof val === "number") {
      if (val > 10000000) {
        const strVal = String(val);
        result = `${strVal.substring(0, 4)}-${strVal.substring(4, 6)}-${strVal.substring(6, 8)}`;
      } else {
        const date = new Date(Math.round((val - 25569) * 86400 * 1000));
        date.setMinutes(date.getMinutes() + date.getTimezoneOffset());
        result = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      }
    } else {
      let str = String(val).trim().replace(/[/.]/g, "-").replace(/[\u4e00-\u9fa5]/g, "");
      const match = str.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
      if (match) {
        result = `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}`;
      } else {
        const match8 = str.match(/^(\d{4})(\d{2})(\d{2})$/);
        if (match8) result = `${match8[1]}-${match8[2]}-${match8[3]}`;
      }
    }
    return isValidDateString(result) ? result : "";
  };

  const handleExcelExport = () => {
    if (!window.XLSX) return showToast(t('loading'), "warning");
    if (auth.role !== "admin") return showToast(t('toastNoPermission'), "error");
    if (products.length === 0) return showToast(t('noProducts'), "warning");

    const exportData = products.map((p) => ({
      "貨號": p.barcode,
      "商品名稱": p.name,
      "溫層": p.category === "frozen" ? "冷凍" : "常溫",
      "存放地點": p.location || "",
      "數量": p.quantity,
      "狀態": p.isSoldOut || p.quantity <= 0 ? "已售完" : "架上",
      "進貨日期": p.receiveDate,
      "有效期限": p.expiryDate,
      "提醒天數": p.reminderDays,
      "最後異動者": p.lastUpdatedBy || "系統" 
    }));

    const ws = window.XLSX.utils.json_to_sheet(exportData);
    const wb = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(wb, ws, "庫存報表");
    window.XLSX.writeFile(wb, `${auth.store}_庫存報表_${getTodayStr()}.xlsx`);
    showToast(t('toastExportSuccess'), "success");
  };

  const handleExcelImport = async (e) => {
    if (!window.XLSX) return showToast(t('loading'), "warning");
    if (auth.role !== "admin") return showToast(t('toastNoPermission'), "error");
    const file = e.target.files[0];
    if (!file) return;
    setIsImporting(true);

    let defaultReceiveDate = getTodayStr();
    const filenameMatch = file.name.match(/(\d{4}-\d{2}-\d{2})|(?:\D|^)(\d{4})(?:\D|$)/);
    if (filenameMatch) {
      if (filenameMatch[1]) {
        if (isValidDateString(filenameMatch[1])) {
          defaultReceiveDate = filenameMatch[1];
          showToast(t('toastDateAutoFill', { date: defaultReceiveDate }));
        } else {
          showToast(t('toastFilenameDateInvalid', { raw: filenameMatch[1], date: defaultReceiveDate }), "warning");
        }
      } else if (filenameMatch[2]) {
        const month = filenameMatch[2].substring(0, 2);
        const day = filenameMatch[2].substring(2, 4);
        const currentYear = new Date().getFullYear();
        const candidateDate = `${currentYear}-${month}-${day}`;
        if (isValidDateString(candidateDate)) {
          defaultReceiveDate = candidateDate;
          showToast(t('toastDateAutoFill', { date: defaultReceiveDate }));
        } else {
          showToast(t('toastFilenameDateInvalid', { raw: filenameMatch[2], date: defaultReceiveDate }), "warning");
        }
      }
    }

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const bstr = evt.target.result;
        const wb = window.XLSX.read(bstr, { type: "binary", cellDates: true });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const data = window.XLSX.utils.sheet_to_json(ws);

        const aggregatedMap = new Map();
        let skippedCount = 0;
        let blankLocationCount = 0;
        const skipReasons = {};
        const skippedRows = [];
        const previewRows = [];
        const addSkipReason = (rowIndex, name, barcode, expiry, qty, loc, reason) => {
          skippedCount++;
          skipReasons[reason] = (skipReasons[reason] || 0) + 1;
          skippedRows.push({ rowNumber: rowIndex + 2, reason });
          if (previewRows.length < 20) {
            previewRows.push({
              rowNumber: rowIndex + 2,
              name: name || "—",
              barcode: barcode || "—",
              expiryDate: expiry || "—",
              quantity: qty !== undefined ? qty : "—",
              location: loc || "",
              actionType: "skip",
              reason,
            });
          }
        };
        const currentUserStr = getCurrentUserString();
        const nowStr = new Date().toISOString();
        const masterCache = new Map();
        let nameMismatchCount = 0;

        for (let rowIndex = 0; rowIndex < data.length; rowIndex++) {
          const row = data[rowIndex];
          const name = String(row["商品名稱"] || row["品名"] || row["名稱"] || "").trim();
          const rawBarcode = row["貨號"] || row["商品條碼"] || row["條碼"] || "";
          const locationRaw = String(row["存放地點"] || row["地點"] || row["儲位"] || "").trim();
          const expiryRaw = row["有效期限"] || row["到期日"] || row["到期日期"] || row["效期"];
          const rawQtyVal =
            row["數量(最小單位)"] !== undefined ? row["數量(最小單位)"]
              : row["數量"] !== undefined ? row["數量"]
              : row["庫存"] !== undefined ? row["庫存"]
              : row["Qty"] !== undefined ? row["Qty"]
              : undefined;

          if (!name) {
            addSkipReason(rowIndex, "", String(rawBarcode), String(expiryRaw || ""), rawQtyVal, locationRaw, "名稱空白");
            continue;
          }

          const parsedExpiry = formatExcelDate(expiryRaw);
          if (!parsedExpiry) {
            addSkipReason(rowIndex, name, String(rawBarcode), String(expiryRaw || ""), rawQtyVal, locationRaw, "效期無效");
            continue;
          }

          const receiveRaw = row["進貨日"] || row["進貨日期"];
          let parsedReceive = defaultReceiveDate;
          if (receiveRaw !== undefined && receiveRaw !== null && String(receiveRaw).trim() !== "") {
            parsedReceive = formatExcelDate(receiveRaw);
            if (!parsedReceive) {
              addSkipReason(rowIndex, name, String(rawBarcode), parsedExpiry, rawQtyVal, locationRaw, "進貨日無效");
              continue;
            }
          }
          if (parsedExpiry < parsedReceive) {
            addSkipReason(rowIndex, name, String(rawBarcode), parsedExpiry, rawQtyVal, locationRaw, "效期早於進貨日");
            continue;
          }

          let parsedQty = 1;
          let isSoldOut = false;
          if (rawQtyVal === undefined || rawQtyVal === null || String(rawQtyVal).trim() === "") {
            parsedQty = 1;
          } else if (String(rawQtyVal).trim() === "已賣完") {
            parsedQty = 0;
            isSoldOut = true;
          } else {
            const numQty = Number(rawQtyVal);
            if (!Number.isInteger(numQty) || numQty < 0) {
              addSkipReason(rowIndex, name, String(rawBarcode), parsedExpiry, rawQtyVal, locationRaw, "數量無效");
              continue;
            }
            parsedQty = numQty;
            isSoldOut = parsedQty === 0;
          }

          const barcode = rawBarcode ? String(rawBarcode).trim() : name;
          const normBarcode = normalizeBarcode(barcode);

          let category = "room_temp";
          let rDays = 60, hasRem2 = false, rDays2 = 14;
          const rawCategoryStr = String(row["溫層"] || row["分類"] || "");
          if (rawCategoryStr.includes("冷凍")) category = "frozen";

          const localMatch = products.find((p) => normalizeBarcode(p.barcode) === normBarcode);
          if (localMatch) {
            if (!rawCategoryStr) category = normalizeCategory(localMatch.category);
            rDays = localMatch.reminderDays !== undefined ? Number(localMatch.reminderDays) : 60;
            hasRem2 = Boolean(localMatch.hasSecondReminder);
            rDays2 = localMatch.reminderDays2 !== undefined ? Number(localMatch.reminderDays2) : 14;
            if (String(localMatch.name || "").trim() !== name) nameMismatchCount++;
          } else if (!useLocalMode && db) {
            if (!masterCache.has(normBarcode)) {
              const safeId = barcode.replace(/\//g, "_");
              try {
                const docSnap = await db.collection("master_products").doc(safeId).get();
                masterCache.set(normBarcode, docSnap.exists ? docSnap.data() : null);
              } catch (err) {
                masterCache.set(normBarcode, null);
              }
            }
            const master = masterCache.get(normBarcode);
            if (master) {
              if (!rawCategoryStr) category = normalizeCategory(master.category);
              rDays = master.reminderDays !== undefined ? Number(master.reminderDays) : 60;
              hasRem2 = Boolean(master.hasSecondReminder);
              rDays2 = master.reminderDays2 !== undefined ? Number(master.reminderDays2) : 14;
              if (master.name && String(master.name).trim() !== name) nameMismatchCount++;
            }
          }

          const rawReminderVal = row["提醒天數"];
          let hasExplicitReminder = false;
          if (rawReminderVal !== undefined && rawReminderVal !== null && String(rawReminderVal).trim() !== "") {
            const numRem = Number(rawReminderVal);
            if (!Number.isInteger(numRem) || numRem < 0 || numRem > 365) {
              addSkipReason(rowIndex, name, barcode, parsedExpiry, parsedQty, locationRaw, "提醒天數無效");
              continue;
            }
            rDays = numRem;
            hasExplicitReminder = true;
          }

          const location = locationRaw;
          if (!location) blankLocationCount++;

          const mergeKey = buildMergeKey({ barcode, expiryDate: parsedExpiry, location, category });
          const aggKey = `${mergeKey}|${name}`;

          if (aggregatedMap.has(aggKey)) {
            const agg = aggregatedMap.get(aggKey);
            agg.quantity += parsedQty;
            agg.isSoldOut = agg.quantity <= 0;
            agg.receiveDate = pickEarlierDate(agg.receiveDate, parsedReceive);
            if (hasExplicitReminder) {
              agg.reminderDays = rDays;
              agg._hasExplicitReminder = true;
            }
          } else {
            aggregatedMap.set(aggKey, {
              id: buildDeterministicDocId(mergeKey, name),
              barcode,
              name,
              category,
              location,
              receiveDate: parsedReceive,
              expiryDate: parsedExpiry,
              quantity: parsedQty,
              isSoldOut,
              reminderDays: rDays,
              hasSecondReminder: hasRem2,
              reminderDays2: rDays2,
              updatedAt: nowStr,
              locationUpdatedAt: nowStr,
              lastUpdatedBy: currentUserStr,
              _mergeKey: mergeKey,
              _hasExplicitReminder: hasExplicitReminder,
              _aggKey: aggKey,
            });
          }

          if (previewRows.length < 20) {
            previewRows.push({
              rowNumber: rowIndex + 2,
              name,
              barcode,
              expiryDate: parsedExpiry,
              quantity: parsedQty,
              location,
              _aggKey: aggKey,
              actionType: "pending",
            });
          }
        }

        const aggregatedItems = Array.from(aggregatedMap.values());
        const previewPlan = computeImportPlan(aggregatedItems, products, nowStr, currentUserStr);

        const resolvedPreviewRows = previewRows.map((r) => {
          if (r.actionType === "skip") return r;
          return {
            ...r,
            actionType: previewPlan.actionByAggKey.get(r._aggKey) || "add",
          };
        });

        setShowAllSkipReasons(false);
        setImportPreview({
          fileName: file.name,
          totalRows: data.length,
          aggregatedCount: aggregatedItems.length,
          addedCount: previewPlan.addedCount,
          mergedCount: previewPlan.mergedCount,
          skippedCount,
          skipReasons,
          skippedRows,
          blankLocationCount,
          nameMismatchCount,
          previewRows: resolvedPreviewRows,
          aggregatedItems,
        });
      } catch (error) {
        showToast(`${t('toastImportFail')}: ${formatFriendlyError(error, t)}`, "error");
      } finally {
        setIsImporting(false);
        e.target.value = null;
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleConfirmImport = async () => {
    if (!importPreview) return;
    setIsImporting(true);
    try {
      const nowStr = new Date().toISOString();
      const currentUserStr = getCurrentUserString();
      const {
        fileName,
        aggregatedItems,
        skippedCount,
        skipReasons,
        blankLocationCount,
        nameMismatchCount,
        addedCount: previewAdded,
        mergedCount: previewMerged,
      } = importPreview;

      const plan = computeImportPlan(aggregatedItems, products, nowStr, currentUserStr);
      const { updatedProducts, mergedExistingDeltas, finalNewProducts, addedCount, mergedCount } = plan;

      let failedWriteCount = 0;
      let failedChunksList = [];
      if (useLocalMode) {
        setProducts(updatedProducts);
        localStorage.setItem(`expiry_products_${auth.store}`, JSON.stringify(updatedProducts));
        setFailedImportChunks(null);
        syncSnapshotToGoogleSheets(updatedProducts);
        writeAuditLog({
          action: "import",
          productName: fileName,
          note: `彙總 ${aggregatedItems.length} 筆｜新增 ${addedCount}、合併 ${mergedCount}、略過 ${skippedCount}、失敗 0`,
        });
      } else if (db && auth.store) {
        const productsCol = db.collection("stores").doc(auth.store).collection("products");
        const ops = [];
        for (const prod of finalNewProducts) {
          ops.push({ type: "set", ref: productsCol.doc(prod.id), data: prod });
        }
        for (const id in mergedExistingDeltas) {
          const m = mergedExistingDeltas[id];
          const updatePayload = {
            quantity: window.firebase.firestore.FieldValue.increment(m.deltaQty),
            receiveDate: m.receiveDate,
            reminderDays: m.reminderDays,
            updatedAt: m.updatedAt,
            lastUpdatedBy: m.lastUpdatedBy,
          };
          if (m.deltaQty > 0) {
            updatePayload.isSoldOut = false;
          }
          ops.push({
            type: "update",
            ref: productsCol.doc(id),
            data: updatePayload,
          });
        }
        const { failedOps, failedChunks } = await commitOperationsInChunks(db, ops, 400);
        failedWriteCount = failedOps;
        failedChunksList = failedChunks;
        const importRunId = `imp_run_${Date.now()}`;
        if (failedWriteCount === 0) {
          setFailedImportChunks(null);
          syncSnapshotToGoogleSheets(updatedProducts);
        } else {
          setFailedImportChunks({
            importRunId,
            fileName,
            chunks: failedChunksList,
            updatedProductsSnapshot: updatedProducts,
          });
        }
        writeAuditLog({
          action: "import",
          productName: fileName,
          note: `[${importRunId}] 彙總 ${aggregatedItems.length} 筆｜新增 ${addedCount}、合併 ${mergedCount}、略過 ${skippedCount}、失敗 ${failedWriteCount}`,
        });
      }

      const skipDetail = Object.entries(skipReasons).map(([k, v]) => `${k}:${v}`).join("、");
      let summaryMsg = failedWriteCount > 0
        ? t('toastImportSummaryWithFail', { added: addedCount, merged: mergedCount, skipped: skippedCount, failed: failedWriteCount })
        : t('toastImportSummary', { added: addedCount, merged: mergedCount, skipped: skippedCount });
      if (addedCount !== previewAdded || mergedCount !== previewMerged) {
        summaryMsg += ` ${t('importPreviewDiffNote', { added: addedCount, merged: mergedCount })}`;
      }
      if (skipDetail) summaryMsg += `（${skipDetail}）`;
      if (blankLocationCount > 0) summaryMsg += `｜${t('importBlankLocationNotice', { count: blankLocationCount })}`;
      if (nameMismatchCount > 0) summaryMsg += `｜注意：${nameMismatchCount} 筆條碼與既有商品名稱不同`;
      showToast(summaryMsg, failedWriteCount > 0 ? "error" : "success");
      setImportPreview(null);
    } catch (error) {
      showToast(`${t('toastImportFail')}: ${formatFriendlyError(error, t)}`, "error");
    } finally {
      setIsImporting(false);
    }
  };

  const handleRetryFailedImportChunks = async () => {
    if (!db || !failedImportChunks || failedImportChunks.chunks.length === 0) return;
    setIsRetryingImport(true);
    let successOps = 0;
    let failedOps = 0;
    const stillFailedChunks = [];

    for (const chunkInfo of failedImportChunks.chunks) {
      const batch = db.batch();
      chunkInfo.ops.forEach((op) => {
        if (op.type === "set") {
          batch.set(op.ref, op.data, op.options || {});
        } else if (op.type === "update") {
          batch.update(op.ref, op.data);
        } else if (op.type === "delete") {
          batch.delete(op.ref);
        }
      });
      try {
        await batch.commit();
        successOps += chunkInfo.ops.length;
      } catch (err) {
        failedOps += chunkInfo.ops.length;
        stillFailedChunks.push({
          ...chunkInfo,
          error: err?.message || String(err),
        });
      }
    }

    writeAuditLog({
      action: "import_retry",
      productName: failedImportChunks.fileName || "Excel",
      note: `[${failedImportChunks.importRunId || "retry"}] 重跑失敗段：成功 ${successOps} 筆、仍失敗 ${failedOps} 筆`,
    });

    if (stillFailedChunks.length === 0) {
      if (failedImportChunks.updatedProductsSnapshot) {
        syncSnapshotToGoogleSheets(failedImportChunks.updatedProductsSnapshot);
      }
      setFailedImportChunks(null);
      showToast(t('toastRetryAllSuccess'), "success");
    } else {
      setFailedImportChunks({
        ...failedImportChunks,
        chunks: stillFailedChunks,
      });
      showToast(t('toastRetryPartialFail', { success: successOps, failed: failedOps }), "error");
    }
    setIsRetryingImport(false);
  };

  const stats = useMemo(() => {
    let active = 0;
    let dueToday = 0;
    let due7Days = 0;
    let warning = 0;
    let expired = 0;
    let invalid = 0;
    let soldOut = 0;
    const todayMs = new Date(getTodayStr()).getTime();

    products.forEach((p) => {
      if (p.isSoldOut || p.quantity <= 0) {
        soldOut++;
        return;
      }
      active++;
      const st = getExpiryStatus(p.expiryDate, p.reminderDays, p.hasSecondReminder, p.reminderDays2);
      if (st.status === "invalid") {
        invalid++;
        return;
      }
      if (st.status === "expired") expired++;
      else if (st.status === "danger" || st.status === "warning") warning++;

      const diffDays = Math.ceil((new Date(p.expiryDate).getTime() - todayMs) / (1000 * 60 * 60 * 24));
      if (diffDays === 0) dueToday++;
      if (diffDays >= 0 && diffDays <= 7) due7Days++;
    });

    return { active, dueToday, due7Days, warning, expired, invalid, soldOut };
  }, [products, lang]);

  const displayList = useMemo(() => {
    const todayMs = new Date(getTodayStr()).getTime();
    const q = searchQuery.toLowerCase().trim();

    const filteredProducts = products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(q) || String(p.barcode).toLowerCase().includes(q);
      if (!matchSearch) return false;
      if (filterCategory !== "all" && p.category !== filterCategory) return false;
      if (filterLocation !== "all" && p.location !== filterLocation) return false;

      if (filterFloor !== "all") {
        const locUpper = (p.location || "").toUpperCase();
        if (!locUpper.startsWith(filterFloor)) return false;
      }

      const isActuallySoldOut = p.isSoldOut || p.quantity <= 0;
      if (filterStatus === "sold_out") return isActuallySoldOut;
      if (isActuallySoldOut) return false;

      if (filterStatus !== "all") {
        const st = getExpiryStatus(p.expiryDate, p.reminderDays, p.hasSecondReminder, p.reminderDays2);
        if (filterStatus === "warning" && st.status !== "danger" && st.status !== "warning") return false;
        if (filterStatus === "expired" && st.status !== "expired") return false;
        if (filterStatus === "invalid" && st.status !== "invalid") return false;
        if (filterStatus === "due_today" || filterStatus === "due_7days") {
          if (st.status === "invalid") return false;
          const diffDays = Math.ceil((new Date(p.expiryDate).getTime() - todayMs) / (1000 * 60 * 60 * 24));
          if (filterStatus === "due_today" && diffDays !== 0) return false;
          if (filterStatus === "due_7days" && (diffDays < 0 || diffDays > 7)) return false;
        }
      }
      return true;
    });

    const groups = {};
    filteredProducts.forEach((p) => {
      const key = `${String(p.barcode).trim().toLowerCase()}_${String(p.name).trim()}`;
      if (!groups[key]) {
        groups[key] = { key, name: p.name, barcode: p.barcode, category: p.category, totalQuantity: 0, earliestExpiry: null, earliestReceive: null, firstLocation: "", hasInvalidDate: false, batches: [] };
      }
      if (!p.isSoldOut && p.quantity > 0) groups[key].totalQuantity += Number(p.quantity) || 0;
      if (!isValidDateString(p.expiryDate)) groups[key].hasInvalidDate = true;
      groups[key].batches.push(p);
    });

    const list = Object.values(groups).map((g) => {
      g.batches.sort((a, b) => {
        const aValid = isValidDateString(a.expiryDate);
        const bValid = isValidDateString(b.expiryDate);
        if (!aValid && bValid) return -1;
        if (aValid && !bValid) return 1;
        if (!aValid && !bValid) return 0;
        return new Date(a.expiryDate) - new Date(b.expiryDate);
      });
      if (g.batches.length > 0) {
        const firstValid = g.batches.find((b) => isValidDateString(b.expiryDate));
        g.earliestExpiry = firstValid ? new Date(firstValid.expiryDate).getTime() : Infinity;
        g.firstLocation = g.batches[0].location || "未指定";
        g.earliestReceive = Math.min(...g.batches.map(b => {
          const tDate = isValidDateString(b.receiveDate) ? new Date(b.receiveDate).getTime() : Infinity;
          return isNaN(tDate) ? Infinity : tDate;
        }));
      } else {
        g.earliestExpiry = Infinity;
        g.earliestReceive = Infinity;
        g.firstLocation = "";
      }
      return g;
    });

    list.sort((a, b) => {
      if (sortBy === "expiry") {
        if (a.hasInvalidDate && !b.hasInvalidDate) return -1;
        if (!a.hasInvalidDate && b.hasInvalidDate) return 1;
      }
      let result = 0;
      if (sortBy === "expiry") result = (a.earliestExpiry || 0) - (b.earliestExpiry || 0);
      else if (sortBy === "quantity") result = a.totalQuantity - b.totalQuantity;
      else if (sortBy === "receiveDate") result = (a.earliestReceive || 0) - (b.earliestReceive || 0);
      else if (sortBy === "location") result = a.firstLocation.localeCompare(b.firstLocation, "zh-TW");
      else result = a.name.localeCompare(b.name, "zh-TW");
      return sortOrder === "asc" ? result : -result;
    });

    return list;
  }, [products, searchQuery, filterCategory, filterLocation, filterFloor, filterStatus, sortBy, sortOrder, lang]);

  const totalPages = Math.max(1, Math.ceil(displayList.length / itemsPerPage));
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);
  const paginatedList = displayList.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const currentDisplayIds = paginatedList.flatMap((g) => g.batches.map((b) => b.id));

  const toggleSelectAll = () => {
    if (selectedIds.size === currentDisplayIds.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(currentDisplayIds));
  };

  const fifoIds = useMemo(() => {
    const ids = new Set();
    const barcodeEarliest = {};
    const todayStr = getTodayStr();
    const todayMs = new Date(todayStr).getTime();

    products.forEach((p) => {
      if (p.isSoldOut || p.quantity <= 0) return;
      if (!isValidDateString(p.expiryDate)) return;
      const diff = Math.ceil((new Date(p.expiryDate).getTime() - todayMs) / (1000 * 60 * 60 * 24));

      if (diff >= 0) {
        const barcodeKey = String(p.barcode).trim().toLowerCase();
        const current = barcodeEarliest[barcodeKey];
        const pExpiryTime = new Date(p.expiryDate).getTime();
        const pReceiveTime = new Date(p.receiveDate || todayStr).getTime();

        if (!current) {
          barcodeEarliest[barcodeKey] = { ids: [p.id], expiryTime: pExpiryTime, receiveTime: pReceiveTime };
        } else {
          if (pExpiryTime < current.expiryTime) {
            barcodeEarliest[barcodeKey] = { ids: [p.id], expiryTime: pExpiryTime, receiveTime: pReceiveTime };
          } else if (pExpiryTime === current.expiryTime) {
            if (pReceiveTime < current.receiveTime) {
              barcodeEarliest[barcodeKey] = { ids: [p.id], expiryTime: pExpiryTime, receiveTime: pReceiveTime };
            } else if (pReceiveTime === current.receiveTime) {
              current.ids.push(p.id);
            }
          }
        }
      }
    });

    Object.values(barcodeEarliest).forEach((item) => {
      item.ids.forEach(id => ids.add(id));
    });
    return ids;
  }, [products]);

  const renderCalendar = () => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++)
      days.push(<div key={`empty-${i}`} className="p-2"></div>);
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        d
      ).padStart(2, "0")}`;
      const dayProducts = products.filter(
        (p) => isValidDateString(p.expiryDate) && p.expiryDate === dateStr && !p.isSoldOut && p.quantity > 0
      );
      const isSelected = selectedCalendarDay === dateStr;

      let dotColor = "bg-[#0058a3]";
      if (dayProducts.length > 0) {
        const statuses = dayProducts.map(
          (p) =>
            getExpiryStatus(
              p.expiryDate,
              p.reminderDays,
              p.hasSecondReminder,
              p.reminderDays2
            ).status
        );
        if (statuses.includes("expired") || statuses.includes("danger"))
          dotColor = "bg-red-500";
        else if (statuses.includes("warning")) dotColor = "bg-orange-500";
      }

      days.push(
        <button
          key={d}
          onClick={() => setSelectedCalendarDay(dateStr)}
          className={`p-2 border rounded-xl flex flex-col items-center justify-start h-14 relative transition ${
            isSelected
              ? "ring-2 ring-[#0058a3] bg-blue-50"
              : "bg-white hover:bg-gray-50 border-gray-200"
          } ${
            dateStr === getTodayStr()
              ? "border-[#FBD914] border-2 font-bold"
              : ""
          }`}
        >
          <span className="text-sm">{d}</span>
          {dayProducts.length > 0 && (
            <div className={`w-2 h-2 rounded-full mt-1 ${dotColor}`}></div>
          )}
        </button>
      );
    }
    return days;
  };

  if (isLoginModalOpen) {
    return (
      <div className="min-h-screen bg-[#0058a3] flex flex-col items-center justify-center p-4 relative">
        <button 
          onClick={toggleLang}
          className="absolute top-4 right-4 flex items-center gap-2 text-[#0058a3] bg-[#FBD914] px-4 py-2 rounded-full font-bold shadow-lg hover:scale-105 transition"
        >
          <Globe className="w-4 h-4" /> {lang === 'zh' ? 'English' : '中文'}
        </button>

        <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden border-b-8 border-[#FBD914] z-10 mb-8 mt-12">
          <div className="p-8 text-center bg-white">
            <h1 className="text-xl font-black text-[#0058a3] tracking-wider mb-6 flex items-center justify-center gap-2">
              <Package className="w-8 h-8 text-[#FBD914]" /> {t('appTitle')}
            </h1>
            {!auth.store ? (
              <div>
                <p className="text-sm font-bold text-slate-500 mb-4">{t('selectStorePrompt')}</p>
                <div className="grid grid-cols-2 gap-3">
                  {stores.map((store, i) => (
                    <button
                      key={store}
                      onClick={() => setAuth((prev) => ({ ...prev, store }))}
                      className={`p-3 min-h-[48px] border-2 rounded-2xl font-bold text-lg transition-transform active:scale-95 ${
                        STORE_COLORS[i % STORE_COLORS.length]
                      }`}
                    >
                      {store}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleLogin}
                className="space-y-4 animate-in fade-in"
              >
                <div className="flex justify-between items-center mb-4">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="text-gray-400 text-sm min-h-[44px] px-2 flex items-center"
                  >
                    <ChevronLeft className="w-4 h-4 inline" /> {t('change')}
                  </button>
                  <span className="font-bold text-[#0058a3] bg-blue-50 px-3 py-1 rounded">
                    {auth.store} {t('store')}
                  </span>
                </div>
                <div className="text-left">
                  <label htmlFor="empIdLoginInput" className="block text-xs font-black text-slate-700 mb-1">
                    {t('empIdLabel')}
                  </label>
                  <p className="text-[11px] text-slate-500 mb-2">{t('empIdHelper')}</p>
                  <input
                    id="empIdLoginInput"
                    type="text"
                    placeholder={t('empIdPlaceholder')}
                    required
                    value={auth.empIdInput}
                    onChange={(e) =>
                      setAuth((prev) => ({ ...prev, empIdInput: e.target.value }))
                    }
                    className="w-full px-4 py-4 border-2 rounded-2xl font-bold text-center text-lg outline-none focus:border-[#0058a3] bg-gray-50 transition"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 min-h-[48px] bg-[#0058a3] text-[#FBD914] font-black rounded-xl text-lg hover:bg-[#004a89] transition shadow-md"
                >
                  {t('login')}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="absolute bottom-4 sm:bottom-6 w-full text-center flex flex-col gap-1 text-white/70 text-xs font-bold tracking-widest z-10">
          <span>
            &copy; {new Date().getFullYear()} {t('copyright')}
          </span>
          <span className="text-[10px] text-white/50">
            {t('designedBy')} · {t('versionLabel')} {APP_VERSION}
          </span>
        </div>
      </div>
    );
  }

  const weekdaysArr = Array.isArray(t('weekdays')) ? t('weekdays') : ["日", "一", "二", "三", "四", "五", "六"];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24 relative overflow-x-hidden">
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[9999] bg-slate-800 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 animate-in slide-in-from-top-5">
          {toastMessage.type === "error" ? (
            <AlertTriangle className="w-5 h-5 text-red-400" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          )}
          <span className="font-medium text-sm tracking-wide">
            {toastMessage.message}
          </span>
        </div>
      )}
      {confirmDialog && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl border-t-8 border-[#0058a3]">
            <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
              <Info className="w-6 h-6 text-[#0058a3]" /> {t('systemPrompt')}
            </h3>
            <p className="text-slate-600 mb-6 font-medium">
              {confirmDialog.message}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDialog(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-300 font-bold text-slate-600"
              >
                {t('cancel')}
              </button>
              <button
                onClick={() => {
                  confirmDialog.onConfirm();
                  setConfirmDialog(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#0058a3] text-white font-bold"
              >
                {t('confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
      {isScannerOpen && (
        <div className="fixed inset-0 z-[999] bg-black flex flex-col items-center justify-center">
          <button
            onClick={handleStopScanner}
            className="absolute top-6 right-6 z-10 bg-white/20 p-3 rounded-full text-white"
          >
            <X className="w-8 h-8" />
          </button>
          <div
            id="reader"
            className="w-full max-w-sm bg-gray-900 overflow-hidden shadow-2xl rounded-2xl border-4 border-[#FBD914]"
          ></div>
          <p className="text-white mt-8 font-bold tracking-widest animate-pulse flex items-center gap-2">
            <Camera className="w-5 h-5" /> {t('alignBarcode')}
          </p>
        </div>
      )}

      <header className="bg-[#0058a3] shadow-md sticky top-0 z-30 border-b-[6px] border-[#FBD914] py-4 px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Package className="w-10 h-10 text-[#FBD914] drop-shadow-md" />
          <div>
            <h1 className="font-black text-xl text-white tracking-wider">
              {t('appTitle')}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded font-bold truncate max-w-[120px]">
                {auth.store} {t('store')} - {auth.name || auth.empId} ({auth.role === "admin" ? t('manager') : t('staff')})
              </span>
              <button onClick={toggleLang} className="text-white/70 hover:text-white flex items-center gap-1 ml-1 bg-white/10 px-2 py-0.5 rounded">
                <Globe className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold">{lang === 'zh' ? 'EN' : '中'}</span>
              </button>
              <button
                onClick={handleLogout}
                className="text-white/70 hover:text-white ml-1"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <button
            onClick={() => setIsCalendarOpen(true)}
            className="p-2.5 bg-white/10 text-white rounded-xl flex items-center justify-center"
          >
            <CalendarDays className="w-5 h-5" />
          </button>
          {auth.role === "admin" && (
            <>
              <button
                onClick={() => {
                  const defaultStart = getDateOffsetStr(-7);
                  const defaultEnd = getTodayStr();
                  setAuditStartDate(defaultStart);
                  setAuditEndDate(defaultEnd);
                  setIsAuditOpen(true);
                  cleanupExpiredAuditLogs();
                  fetchAuditLogs({ startStr: defaultStart, endStr: defaultEnd, loadMore: false });
                }}
                className="p-2.5 bg-white/10 text-white rounded-xl flex items-center justify-center"
                title={t('auditLogTitle')}
              >
                <Clock className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="p-2.5 bg-white/10 text-white rounded-xl flex items-center justify-center"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={handleExcelExport}
                className="p-2.5 bg-white/10 text-white rounded-xl flex items-center justify-center"
              >
                <FileDown className="w-5 h-5" />
              </button>
              <label className="p-2.5 bg-white/10 text-white rounded-xl cursor-pointer flex items-center justify-center">
                {isImporting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <FileUp className="w-5 h-5" />
                )}
                <input
                  type="file"
                  accept=".xlsx, .xls"
                  className="hidden"
                  onChange={handleExcelImport}
                />
              </label>
            </>
          )}
          <button
            onClick={() => {
              setFormData({
                ...defaultForm,
                category: "room_temp"
              });
              setEditingId(null);
              setIsModalOpen(true);
            }}
            className="px-4 py-2.5 bg-[#FBD914] text-[#0058a3] rounded-xl font-black flex items-center gap-1 shadow-lg border-b-4 border-[#d4b50d] active:border-b-0"
          >
            <Plus className="w-5 h-5" /> {t('addProduct')}
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {(useLocalMode || isOfflineBannerVisible) && (
          <div className="mb-4 p-3.5 rounded-2xl border-2 border-amber-400 bg-amber-50 text-amber-900 shadow-sm flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs">
              <div className="font-black">{t('offlineBannerTitle')}</div>
              <div className="text-amber-800 mt-0.5">{t('offlineBannerSub')}</div>
            </div>
          </div>
        )}
        {failedImportChunks && failedImportChunks.chunks.length > 0 && (
          <div className="mb-4 p-4 rounded-2xl border-2 border-red-300 bg-red-50 text-red-800 shadow-sm">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="text-xs font-black flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{t('importFailedBannerTitle')}</span>
              </div>
              <button
                type="button"
                onClick={() => setFailedImportChunks(null)}
                className="text-xs font-bold text-red-500 hover:text-red-700 shrink-0"
              >
                {t('dismiss')}
              </button>
            </div>
            <ul className="list-disc pl-5 text-xs space-y-1 mb-3 font-medium">
              {failedImportChunks.chunks.map((c) => (
                <li key={c.chunkIndex}>
                  {t('importFailedChunkItem', {
                    chunk: c.chunkIndex,
                    start: c.startItem,
                    end: c.endItem,
                    reason: c.error,
                  })}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={handleRetryFailedImportChunks}
              disabled={isRetryingImport}
              className="px-4 py-2 bg-red-600 text-white text-xs font-black rounded-xl hover:bg-red-700 disabled:opacity-50 flex items-center gap-1.5"
            >
              {isRetryingImport ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              {isRetryingImport ? t('retryingFailedChunks') : t('retryFailedChunksBtn')}
            </button>
          </div>
        )}
        {stats.invalid > 0 && (
          <div
            onClick={() => {
              setFilterStatus(filterStatus === "invalid" ? "all" : "invalid");
              setCurrentPage(1);
            }}
            className={`cursor-pointer transition p-2.5 mb-3 rounded-xl border-2 flex items-center justify-between shadow-sm ${
              filterStatus === "invalid"
                ? "bg-purple-700 border-purple-700 text-white"
                : "bg-purple-50 border-purple-300 text-purple-800"
            }`}
          >
            <span className="text-xs font-black flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> {t('invalidDateCount')}
            </span>
            <span className="text-sm font-black">
              {stats.invalid} {lang === "zh" ? "筆" : ""}
            </span>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2 mb-2">
          <button
            type="button"
            onClick={() => {
              setFilterStatus(filterStatus === "due_today" ? "all" : "due_today");
              setCurrentPage(1);
            }}
            className={`cursor-pointer transition p-2.5 min-h-[56px] rounded-xl border-2 flex items-center justify-between px-4 shadow-sm ${
              filterStatus === "due_today"
                ? "bg-rose-600 border-rose-600 text-white"
                : "bg-rose-50 border-rose-200 text-rose-700"
            }`}
          >
            <span className="text-xs font-black">{t('dueToday')}</span>
            <span className="text-xl font-black">{stats.dueToday}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterStatus(filterStatus === "due_7days" ? "all" : "due_7days");
              setCurrentPage(1);
            }}
            className={`cursor-pointer transition p-2.5 min-h-[56px] rounded-xl border-2 flex items-center justify-between px-4 shadow-sm ${
              filterStatus === "due_7days"
                ? "bg-amber-500 border-amber-500 text-white"
                : "bg-amber-50 border-amber-200 text-amber-800"
            }`}
          >
            <span className="text-xs font-black">{t('due7Days')}</span>
            <span className="text-xl font-black">{stats.due7Days}</span>
          </button>
        </div>
        <div
          className={`grid ${
            auth.role === "admin" ? "grid-cols-4" : "grid-cols-3"
          } gap-2 mb-5`}
        >
          <button
            type="button"
            onClick={() => {
              setFilterStatus("all");
              setCurrentPage(1);
            }}
            className={`cursor-pointer transition p-2 min-h-[56px] rounded-xl border-2 flex flex-col items-center justify-center shadow-sm ${
              filterStatus === "all"
                ? "bg-[#0058a3] border-[#0058a3] text-white"
                : "bg-white border-gray-200 text-slate-700"
            }`}
          >
            <span className="text-xl font-black">{stats.active}</span>
            <span className="text-[10px] font-bold">{t('allProducts')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterStatus(filterStatus === "warning" ? "all" : "warning");
              setCurrentPage(1);
            }}
            className={`cursor-pointer transition p-2 min-h-[56px] rounded-xl border-2 flex flex-col items-center justify-center shadow-sm ${
              filterStatus === "warning"
                ? "bg-orange-500 border-orange-500 text-white"
                : "bg-orange-50 border-orange-200 text-orange-700"
            }`}
          >
            <span className="text-xl font-black">{stats.warning}</span>
            <span className="text-[10px] font-bold">{t('warning')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterStatus(filterStatus === "expired" ? "all" : "expired");
              setCurrentPage(1);
            }}
            className={`cursor-pointer transition p-2 min-h-[56px] rounded-xl border-2 flex flex-col items-center justify-center shadow-sm ${
              filterStatus === "expired"
                ? "bg-red-600 border-red-600 text-white"
                : "bg-red-50 border-red-200 text-red-600"
            }`}
          >
            <span className="text-xl font-black">{stats.expired}</span>
            <span className="text-[10px] font-bold">{t('expired')}</span>
          </button>
          {auth.role === "admin" && (
            <button
              type="button"
              onClick={() => {
                setFilterStatus(filterStatus === "sold_out" ? "all" : "sold_out");
                setCurrentPage(1);
              }}
              className={`cursor-pointer transition p-2 min-h-[56px] rounded-xl border-2 flex flex-col items-center justify-center shadow-sm ${
                filterStatus === "sold_out"
                  ? "bg-gray-600 border-gray-600 text-white"
                  : "bg-gray-100 border-gray-200 text-gray-600"
              }`}
            >
              <span className="text-xl font-black">{stats.soldOut}</span>
              <span className="text-[10px] font-bold">{t('soldOutList')}</span>
            </button>
          )}
        </div>

        <div className="flex flex-col gap-4 mb-6">
          <div className="flex gap-2 bg-gray-200 p-1.5 rounded-xl w-full overflow-x-auto custom-scrollbar items-center">
            <button
              onClick={() => {
                setFilterCategory("all");
                setFilterFloor("all");
                setFilterLocation("all");
                setCurrentPage(1);
              }}
              className={`flex-shrink-0 px-4 py-2 text-sm font-bold rounded-lg ${
                filterCategory === "all" && filterFloor === "all" && filterLocation === "all"
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-gray-500"
              }`}
            >
              {t('all')}
            </button>
            <button
              onClick={() => {
                setFilterCategory("room_temp");
                setCurrentPage(1);
              }}
              className={`flex-shrink-0 px-3 py-2 text-sm font-bold rounded-lg flex items-center gap-1 ${
                filterCategory === "room_temp"
                  ? "bg-white text-orange-600 shadow-sm"
                  : "text-gray-500"
              }`}
            >
              <Sun className="w-4 h-4" /> {t('roomTemp')}
            </button>
            <button
              onClick={() => {
                setFilterCategory("frozen");
                setCurrentPage(1);
              }}
              className={`flex-shrink-0 px-3 py-2 text-sm font-bold rounded-lg flex items-center gap-1 ${
                filterCategory === "frozen"
                  ? "bg-white text-[#0058a3] shadow-sm"
                  : "text-gray-500"
              }`}
            >
              <Snowflake className="w-4 h-4" /> {t('frozen')}
            </button>

            {availableFloors.length > 0 && (
              <div className="w-px h-6 bg-gray-300 mx-1 flex-shrink-0"></div>
            )}

            {availableFloors.map(floor => (
              <button
                key={floor}
                onClick={() => {
                  setFilterFloor(filterFloor === floor ? "all" : floor);
                  setFilterLocation("all");
                  setCurrentPage(1);
                }}
                className={`flex-shrink-0 px-3 py-2 text-sm font-bold rounded-lg flex items-center gap-1 ${
                  filterFloor === floor
                    ? "bg-[#0058a3] text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-300"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" /> {floor}
              </button>
            ))}

          </div>
          <div className="flex gap-2 flex-col sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-12 pr-14 py-3 bg-white border-2 border-gray-200 rounded-xl text-sm font-bold focus:border-[#0058a3] outline-none"
              />
              <button
                onClick={() => handleStartScanner("search")}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-50 text-[#0058a3] rounded-lg flex items-center justify-center"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="flex gap-2">
              <select
                value={filterLocation}
                onChange={(e) => {
                  setFilterLocation(e.target.value);
                  if (e.target.value !== "all") setFilterFloor("all"); 
                  setCurrentPage(1);
                }}
                className="px-3 py-3 bg-white border-2 border-gray-200 rounded-xl text-sm font-bold text-slate-600 outline-none max-w-[120px] truncate"
              >
                <option value="all">{t('allLocations')}</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-3 bg-white border-2 border-gray-200 rounded-xl text-sm font-bold text-slate-600 outline-none"
              >
                <option value="name_group">{t('sortByName')}</option>
                <option value="expiry">{t('sortByExpiry')}</option>
                <option value="quantity">{t('sortByQuantity')}</option>
                <option value="receiveDate">{t('sortByReceive')}</option>
                <option value="location">{t('sortByLocation')}</option>
              </select>
              <button
                onClick={() =>
                  setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
                }
                className="px-3 bg-white border-2 border-gray-200 rounded-xl text-gray-500 flex items-center justify-center"
              >
                <ArrowUpDown
                  className={`w-5 h-5 ${
                    sortOrder === "desc" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {auth.role === "admin" && (
          <div className="flex justify-between items-center mb-4 bg-white p-2.5 rounded-xl border-2 border-gray-200 shadow-sm">
            <label className="flex items-center gap-2 cursor-pointer font-bold text-sm text-slate-600">
              <input
                type="checkbox"
                checked={
                  currentDisplayIds.length > 0 &&
                  selectedIds.size === currentDisplayIds.length
                }
                onChange={toggleSelectAll}
                className="w-4 h-4 accent-[#0058a3] rounded"
              />
              {t('selectAll')} ({selectedIds.size > 0 ? `${t('selectedCount')} ${selectedIds.size}` : `${t('totalCount')} ${displayList.length} ${t('items')}`})
            </label>
            {selectedIds.size > 0 && (
              <button
                onClick={handleBulkDelete}
                className="px-4 py-1.5 bg-red-600 text-white text-sm font-bold rounded-lg shadow-sm hover:bg-red-700 flex items-center gap-1"
              >
                <Trash2 className="w-4 h-4" /> {t('bulkDelete')}
              </button>
            )}
          </div>
        )}

        {loading ? (
          <div className="text-center py-20 text-gray-400 font-bold">
            <Loader2 className="w-10 h-10 animate-spin mx-auto text-[#0058a3]" />{" "}
            {t('loading')}
          </div>
        ) : paginatedList.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200 text-gray-400 font-bold tracking-widest">
            {t('noProducts')}
          </div>
        ) : (
          <div className="space-y-5">
            {paginatedList.map((group) => (
              <div
                key={group.key}
                className="bg-white rounded-2xl shadow-sm border-2 border-gray-200 overflow-hidden relative"
              >
                <div className="bg-slate-50 p-4 border-b flex justify-between items-center">
                  <div className="flex-1">
                    <h3 className="font-black text-slate-800 text-lg leading-tight flex items-center gap-2">
                      <Package className="w-5 h-5 text-gray-400" /> {group.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-black tracking-widest ${
                          group.category === "frozen"
                            ? "bg-[#0058a3]/10 text-[#0058a3]"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {group.category === "frozen" ? t('frozen') : t('roomTemp')}
                      </span>
                      <div className="text-xs text-slate-500 font-mono">
                        <Barcode className="w-3.5 h-3.5 inline mr-1" />
                        {group.barcode}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-500 font-bold">
                      {t('totalQty')}
                    </span>
                    <div className="text-2xl font-black text-[#0058a3]">
                      {group.totalQuantity}
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white space-y-3">
                  {group.batches.map((product) => {
                    const status = getExpiryStatus(
                      product.expiryDate,
                      product.reminderDays,
                      product.hasSecondReminder,
                      product.reminderDays2
                    );
                    const isFIFO = fifoIds.has(product.id);
                    const isActuallySoldOut =
                      product.isSoldOut || product.quantity <= 0;

                    return (
                      <div
                        key={product.id}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl border-2 relative transition ${
                          isActuallySoldOut
                            ? "bg-gray-100 border-gray-300 opacity-70"
                            : isFIFO
                            ? "border-[#0058a3] bg-blue-50/30"
                            : status.border
                        }`}
                      >
                        {isFIFO && !isActuallySoldOut && (
                          <div className="absolute -top-3 -right-2 z-[10]">
                            <span className="bg-[#0058a3] text-[#FBD914] text-[10px] font-black px-2.5 py-1 rounded-full shadow-md animate-pulse border-2 border-white">
                              🏷️ {t('firstToExpire')}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center gap-3 flex-1 mb-3 sm:mb-0">
                          {auth.role === "admin" && (
                            <input
                              type="checkbox"
                              checked={selectedIds.has(product.id)}
                              onChange={() => {
                                const next = new Set(selectedIds);
                                if (next.has(product.id))
                                  next.delete(product.id);
                                else next.add(product.id);
                                setSelectedIds(next);
                              }}
                              className="w-4 h-4 accent-[#0058a3] rounded"
                            />
                          )}
                          <div className="flex flex-col gap-1 w-full">
                            <div className="flex items-center gap-2 text-sm font-bold text-slate-700 flex-wrap">
                              <MapPin className="w-4 h-4 text-[#0058a3]" />{" "}
                              {product.location || t('locationUnassigned')}{" "}
                              {(!product.locationUpdatedAt ||
                                new Date() -
                                  new Date(product.locationUpdatedAt) >
                                  14 * 24 * 60 * 60 * 1000) &&
                                !isActuallySoldOut && (
                                  <span className="text-[10px] bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded-md font-bold">
                                    {t('pendingCheck')}
                                  </span>
                                )}
                              <span className="text-gray-300 ml-1">|</span>{" "}
                              {t('qty')}:{" "}
                              <span
                                className={
                                  isActuallySoldOut
                                    ? "text-red-500 font-black"
                                    : ""
                                }
                              >
                                {product.quantity}
                              </span>
                            </div>
                            <div className="text-xs text-gray-500 flex flex-wrap gap-2 items-center">
                              <span>{t('receiveShort')}: {product.receiveDate}</span>
                              <span className="font-bold text-slate-700">
                                {t('expiryShort')}: {product.expiryDate}
                              </span>
                              {(() => {
                                const actorDisplay = product.lastUpdatedBy
                                  ? (product.lastUpdatedBy === "管理" ? t('manager') : (product.lastUpdatedBy === "一般" ? t('staff') : product.lastUpdatedBy))
                                  : "";
                                const timeDisplay = formatTaiwanDateTime(product.updatedAt);
                                const combined = actorDisplay || timeDisplay
                                  ? `${actorDisplay || "—"}｜${timeDisplay || "—"}`
                                  : "—";
                                return (
                                  <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded ml-auto flex items-center gap-1">
                                    <Clock className="w-3 h-3 shrink-0" />
                                    {t('lastUpdatedLabel')}：{combined}
                                  </span>
                                );
                              })()}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                          {!isActuallySoldOut && (
                            <div
                              className={`px-3 py-1.5 rounded-lg ${status.bg} ${status.color} font-black text-xs flex flex-col items-center justify-center min-w-[70px] shadow-sm`}
                            >
                              <span>{status.label}</span>
                              {status.status !== "invalid" && (
                                <span>
                                  {status.status === "expired"
                                    ? t('overDays', {days: status.days})
                                    : t('leftDays', {days: status.days})}
                                </span>
                              )}
                            </div>
                          )}
                          {isActuallySoldOut && (
                            <div className="px-3 py-1.5 rounded-lg bg-gray-200 text-gray-500 font-black text-xs flex items-center justify-center shadow-sm">
                              {t('soldOut')}
                            </div>
                          )}
                          <div className="flex gap-1.5 flex-wrap">
                            {!isActuallySoldOut && (
                              <>
                                <button
                                  type="button"
                                  aria-label="-1"
                                  onClick={() => handleQuantityMinus(product)}
                                  className="min-h-[44px] min-w-[44px] px-2.5 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg flex items-center gap-1 justify-center"
                                >
                                  <Minus className="w-4 h-4" />
                                  <span className="text-xs font-bold">1</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleMarkSoldOut(product)}
                                  className="min-h-[44px] min-w-[44px] px-2.5 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg text-xs font-bold flex items-center justify-center"
                                >
                                  {t('markSoldOut')}
                                </button>
                                {product.quantity > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSplitData({ sourceId: product.id, qty: 1, location: "" });
                                      setIsSplitModalOpen(true);
                                    }}
                                    className="min-h-[44px] min-w-[44px] px-2.5 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-xs font-bold flex items-center justify-center"
                                    title={t('splitStock')}
                                  >
                                    {t('split')}
                                  </button>
                                )}
                              </>
                            )}
                            <button
                              type="button"
                              aria-label={t('editProduct')}
                              onClick={() => handleEdit(product)}
                              className="min-h-[44px] min-w-[44px] p-2 text-[#0058a3] bg-blue-50 hover:bg-blue-100 rounded-lg flex items-center justify-center"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            {auth.role === "admin" && (
                              <button
                                type="button"
                                aria-label="Delete"
                                onClick={() => handleDelete(product.id)}
                                className="min-h-[44px] min-w-[44px] p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg flex items-center justify-center"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 bg-white border-2 border-gray-200 rounded-xl disabled:opacity-50 flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <span className="font-bold text-slate-600">
              {t('pagePrefix')} {currentPage} {t('pageMiddle')} {totalPages} {t('pageSuffix')}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 bg-white border-2 border-gray-200 rounded-xl disabled:opacity-50 flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </main>

      <footer className="w-full text-center py-6 text-slate-400 text-xs font-bold tracking-widest relative z-10 flex flex-col gap-1">
        <span>
          &copy; {new Date().getFullYear()} {t('copyright')}
        </span>
        <span className="text-[10px] text-slate-300">
          {t('designedBy')} · {t('versionLabel')} {APP_VERSION}
        </span>
      </footer>

      {isSettingsOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl p-6 border-t-8 border-[#0058a3] max-h-[90vh] overflow-y-auto overflow-x-hidden">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black flex items-center gap-2 text-[#0058a3]">
                <Settings className="w-6 h-6" /> {t('settingsTitle')}
              </h2>
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="p-2 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 mb-6">
              <button
                onClick={handleBulkSyncToSheet}
                disabled={isSyncing}
                className="w-full py-2.5 bg-blue-50 text-[#0058a3] border border-blue-200 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                {isSyncing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                {isSyncing ? t('syncing') : t('syncToSheet')}
              </button>
            </div>
            
            {/* 🌟 權限管理 (Users) */}
            <h3 className="font-bold text-sm text-slate-700 mb-2 border-b pb-1 flex items-center gap-1">
              <Users className="w-4 h-4" /> {t('userManagement')}
            </h3>
            <div className="flex flex-col gap-2 mb-4 bg-slate-50 p-3 rounded-xl border">
              <div className="flex gap-2">
                <input
                  value={newEmpId}
                  onChange={(e) => setNewEmpId(e.target.value)}
                  placeholder={t('empId')}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm font-bold outline-none"
                />
                <input
                  value={newEmpName}
                  onChange={(e) => setNewEmpName(e.target.value)}
                  placeholder={t('empName')}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm font-bold outline-none"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={newEmpRole}
                  onChange={(e) => setNewEmpRole(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm font-bold outline-none bg-white"
                >
                  <option value="staff">{t('roleStaff')}</option>
                  <option value="admin">{t('roleAdmin')}</option>
                </select>
                <button
                  onClick={() => {
                    const empIdTrim = newEmpId.trim();
                    if (!empIdTrim) return showToast(t('toastUserEmptyError'), "error");
                    if (storeUsers.some(u => u.empId === empIdTrim)) return showToast(t('toastUserExistsError'), "error");
                    
                    const updated = [...storeUsers, { empId: empIdTrim, name: newEmpName.trim(), role: newEmpRole }];
                    updateUsersInDb(updated);
                    writeAuditLog({
                      action: "user_add",
                      productName: `${newEmpName.trim() || empIdTrim} (${empIdTrim})`,
                      note: `角色：${newEmpRole}`,
                    });
                    setNewEmpId(""); setNewEmpName(""); setNewEmpRole("staff");
                    showToast(t('toastUserAdded'), "success");
                  }}
                  className="px-4 py-2 bg-[#0058a3] text-[#FBD914] font-bold rounded-lg flex items-center justify-center gap-1"
                >
                  <UserPlus className="w-4 h-4" /> {t('add')}
                </button>
              </div>
            </div>
            <div className="max-h-[15vh] overflow-y-auto space-y-2 mb-6">
              {storeUsers.map((u) => (
                <div key={u.empId} className="flex justify-between items-center bg-white p-2.5 rounded-xl border shadow-sm">
                  <div className="flex flex-col min-w-0 pr-2">
                    <span className="text-sm font-bold truncate text-slate-800">
                      {u.name || u.empId} <span className="text-xs text-gray-500 font-mono ml-1">({u.empId})</span>
                    </span>
                    <span className={`text-[10px] w-fit px-1.5 py-0.5 rounded ${u.role === 'admin' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                      {u.role === 'admin' ? t('roleAdmin') : t('roleStaff')}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      confirmAction(t('deleteUserConfirm', {name: u.name || t('locationUnassigned'), empId: u.empId}), () => {
                        const updated = storeUsers.filter((user) => user.empId !== u.empId);
                        if (!updated.some(user => user.role === 'admin')) {
                            return showToast(t('toastUserLastAdminError'), "error");
                        }
                        updateUsersInDb(updated);
                        writeAuditLog({
                          action: "user_delete",
                          productName: `${u.name || u.empId} (${u.empId})`,
                          note: `原角色：${u.role}`,
                        });
                        showToast(t('toastUserDeleted'), "success");
                      })
                    }
                    className="p-2 text-red-400 hover:bg-red-50 rounded-lg flex items-center justify-center shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <h3 className="font-bold text-sm text-slate-700 mb-2 border-b pb-1">
              {t('locationSettings')}
            </h3>
            <div className="flex gap-2 mb-4">
              <input
                value={newLocationInput}
                onChange={(e) => setNewLocationInput(e.target.value)}
                placeholder={t('newLocationPlaceholder')}
                className="flex-1 px-3 py-2 border-2 rounded-xl text-sm font-bold outline-none min-w-0"
              />
              <button
                onClick={() => {
                  if (
                    !newLocationInput.trim() ||
                    locations.includes(newLocationInput.trim())
                  )
                    return;
                  const updated = [...locations, newLocationInput.trim()];
                  setLocations(updated);
                  if (useLocalMode)
                    localStorage.setItem(
                      `expiry_manager_settings_${auth.store}`,
                      JSON.stringify({
                        locations: updated,
                        users: storeUsers,
                      })
                    );
                  else
                    db.collection("stores")
                      .doc(auth.store)
                      .collection("settings")
                      .doc("config")
                      .set({ locations: updated }, { merge: true });
                  setNewLocationInput("");
                  showToast(t('toastLocAdded'), "success");
                }}
                disabled={!newLocationInput.trim()}
                className="shrink-0 px-4 py-2 bg-[#0058a3] text-[#FBD914] font-bold rounded-xl flex items-center justify-center"
              >
                {t('add')}
              </button>
            </div>
            <div className="max-h-[15vh] overflow-y-auto space-y-2 mb-6">
              {locations.map((loc, idx) => (
                <div
                  key={loc}
                  className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border"
                >
                  {editingLocationIndex === idx ? (
                    <div className="flex flex-1 gap-2 items-center">
                      <input
                        value={editingLocationValue}
                        onChange={(e) => setEditingLocationValue(e.target.value)}
                        className="flex-1 px-2 py-1 border border-gray-300 rounded-lg text-sm font-bold outline-none focus:border-[#0058a3]"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleEditLocationSubmit(loc, editingLocationValue);
                          if (e.key === 'Escape') setEditingLocationIndex(null);
                        }}
                      />
                      <div className="flex gap-1 shrink-0">
                        <button
                          onClick={() => handleEditLocationSubmit(loc, editingLocationValue)}
                          className="p-1.5 text-emerald-500 hover:bg-emerald-100 rounded-lg flex items-center justify-center"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingLocationIndex(null)}
                          className="p-1.5 text-gray-400 hover:bg-gray-200 rounded-lg flex items-center justify-center"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="text-sm font-bold truncate">{loc}</span>
                      <div className="flex gap-1 shrink-0">
                        <button
                          onClick={() => {
                            setEditingLocationIndex(idx);
                            setEditingLocationValue(loc);
                          }}
                          className="p-1.5 text-[#0058a3] hover:bg-blue-100 rounded-lg flex items-center justify-center"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            confirmAction(t('deleteLocConfirm', {loc}), () => {
                              const updated = locations.filter((l) => l !== loc);
                              setLocations(updated);
                              if (useLocalMode)
                                localStorage.setItem(
                                  `expiry_manager_settings_${auth.store}`,
                                  JSON.stringify({
                                    locations: updated,
                                    users: storeUsers,
                                  })
                                );
                              else
                                db.collection("stores")
                                  .doc(auth.store)
                                  .collection("settings")
                                  .doc("config")
                                  .set({ locations: updated }, { merge: true });
                            })
                          }
                          className="p-1.5 text-red-400 flex items-center justify-center shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {isCalendarOpen && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh]">
            <div className="p-4 bg-[#0058a3] text-white flex justify-between items-center shrink-0">
              <h2 className="text-xl font-black flex items-center gap-2">
                <CalendarDays className="w-6 h-6 text-[#FBD914]" /> {t('calendarTitle')}
              </h2>
              <button
                onClick={() => setIsCalendarOpen(false)}
                className="p-2 hover:bg-white/20 rounded-full flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4 flex-1 overflow-y-auto overflow-x-hidden">
              <div className="flex justify-between items-center mb-4 px-2">
                <button
                  onClick={() =>
                    setCalendarDate(
                      new Date(
                        calendarDate.getFullYear(),
                        calendarDate.getMonth() - 1,
                        1
                      )
                    )
                  }
                  className="p-2 bg-gray-100 rounded-full flex items-center justify-center shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h3 className="font-black text-lg text-[#0058a3]">
                  {lang === 'zh' 
                    ? `${calendarDate.getFullYear()} 年 ${calendarDate.getMonth() + 1} 月`
                    : calendarDate.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
                </h3>
                <button
                  onClick={() =>
                    setCalendarDate(
                      new Date(
                        calendarDate.getFullYear(),
                        calendarDate.getMonth() + 1,
                        1
                      )
                    )
                  }
                  className="p-2 bg-gray-100 rounded-full flex items-center justify-center shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-2 text-center text-xs font-black text-gray-400">
                {weekdaysArr.map((day, i) => <div key={i}>{day}</div>)}
              </div>
              <div className="grid grid-cols-7 gap-1 mb-6">
                {renderCalendar()}
              </div>
              {selectedCalendarDay && (
                <div className="border-t-2 border-dashed pt-4">
                  <h4 className="font-black text-slate-800 mb-3 flex items-center gap-2">
                    <span className="bg-[#FBD914] text-[#0058a3] px-2 py-1 rounded text-xs">
                      {selectedCalendarDay}
                    </span>{" "}
                    {t('expiringProducts')}
                  </h4>
                  <div className="space-y-2">
                    {products.filter(
                      (p) =>
                        p.expiryDate === selectedCalendarDay &&
                        !p.isSoldOut &&
                        p.quantity > 0
                    ).length === 0 ? (
                      <p className="text-gray-400 text-sm font-bold text-center py-4 bg-gray-50 rounded-xl">
                        {t('noExpiringProducts')}
                      </p>
                    ) : (
                      products
                        .filter(
                          (p) =>
                            p.expiryDate === selectedCalendarDay &&
                            !p.isSoldOut &&
                            p.quantity > 0
                        )
                        .map((p) => (
                          <div
                            key={p.id}
                            className="bg-white p-3 rounded-xl flex justify-between items-center border-2 shadow-sm"
                          >
                            <span className="font-bold text-sm text-slate-700 truncate mr-2">
                              {p.name}
                            </span>
                            <span className="text-xs font-black px-2 py-1 bg-blue-50 text-[#0058a3] rounded shrink-0">
                              {t('qty')}: {p.quantity}
                            </span>
                          </div>
                        ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 🌟 拆分 (分貨) 彈出視窗 */}
      {isSplitModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[90] flex flex-col items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-100">
            <div className="flex justify-between items-center p-4 border-b bg-indigo-50 shrink-0">
              <h2 className="font-black text-indigo-800 flex items-center gap-2 text-lg">
                📦 {t('splitStock')}
              </h2>
              <button
                onClick={() => setIsSplitModalOpen(false)}
                className="p-2 text-gray-400 hover:bg-indigo-200 hover:text-indigo-800 rounded-full flex items-center justify-center shrink-0 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-5 flex-1">
              {(() => {
                const source = products.find((p) => p.id === splitData.sourceId);
                if (!source) return null;
                return (
                  <form
                    id="splitForm"
                    onSubmit={handleSplitSubmit}
                    className="space-y-4"
                  >
                    <div className="bg-gray-50 p-3 rounded-xl border mb-2">
                      <div className="text-sm font-bold text-slate-700 truncate">{source.name}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {t('originalLocation')}：{source.location || t('locationUnassigned')} | {t('originalQty')}：{source.quantity}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-black mb-1.5 text-slate-700">
                        {t('moveOutQty')}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max={source.quantity - 1} 
                        required
                        value={splitData.qty}
                        onChange={(e) => setSplitData({ ...splitData, qty: e.target.value })}
                        className="w-full px-3 py-2 border-2 rounded-xl text-sm font-bold focus:border-[#0058a3] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black mb-1.5 text-slate-700">
                        {t('moveToLocation')}
                      </label>
                      <select
                        required
                        value={splitData.location}
                        onChange={(e) => setSplitData({ ...splitData, location: e.target.value })}
                        className="w-full px-3 py-2 border-2 rounded-xl text-sm font-bold focus:border-[#0058a3] outline-none"
                      >
                        <option value="">{t('selectNewLocation')}</option>
                        {locations.map((loc) => (
                          <option key={loc} value={loc} disabled={loc === source.location}>
                            {loc} {loc === source.location ? t('originalLocSuffix') : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  </form>
                );
              })()}
            </div>
            
            <div className="p-4 bg-gray-50 flex gap-3 justify-end border-t shrink-0">
              <button
                type="button"
                onClick={() => setIsSplitModalOpen(false)}
                className="px-5 py-2.5 text-slate-600 bg-white border-2 font-black rounded-xl text-sm flex items-center justify-center"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                form="splitForm"
                className="flex-1 px-5 py-2.5 bg-[#0058a3] text-[#FBD914] font-black rounded-xl shadow-md flex justify-center items-center gap-2 hover:bg-[#004a89] transition"
              >
                {t('confirmSplit')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🌟 新增/編輯商品的彈出視窗 */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[80] flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-100 max-h-[90vh]">
            
            <div className="flex justify-between items-center p-4 sm:p-5 border-b bg-gray-50 shrink-0">
              <h2 className="font-black text-[#0058a3] flex items-center gap-2 text-xl">
                <Package className="w-6 h-6 text-[#FBD914]" />{" "}
                {editingId ? t('editProduct') : t('addProduct')}
              </h2>
              <button
                onClick={closeModal}
                className="p-2 text-gray-400 hover:bg-gray-200 rounded-full flex items-center justify-center shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-4 sm:p-5 flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
              {editingId && (
                <div className="mb-3 px-3 py-2 bg-slate-50 border rounded-xl text-xs text-slate-600 font-bold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0058a3] shrink-0" />
                  <span>
                    {t('lastUpdatedLabel')}：
                    {formData.lastUpdatedBy || formatTaiwanDateTime(formData.updatedAt)
                      ? `${formData.lastUpdatedBy || "—"}｜${formatTaiwanDateTime(formData.updatedAt) || "—"}`
                      : "—"}
                  </span>
                </div>
              )}
              <form
                id="productForm"
                onSubmit={handleSubmit}
                className="space-y-4 pb-6 w-full max-w-full"
              >
                {/* 第一排：商品條碼 */}
                <div>
                  <label className="block text-xs font-black mb-1.5 text-slate-700">
                    {t('barcode')}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="barcode"
                      required
                      value={formData.barcode}
                      onChange={handleInputChange}
                      disabled={auth.role !== "admin" && editingId}
                      className="w-full px-3 py-2 border-2 rounded-xl text-sm font-bold focus:border-[#0058a3] outline-none min-w-0"
                    />
                    <button
                      type="button"
                      onClick={() => handleStartScanner("form")}
                      disabled={auth.role !== "admin" && editingId}
                      className="shrink-0 px-3 py-2 bg-blue-50 text-[#0058a3] rounded-xl border border-blue-200 flex items-center justify-center"
                    >
                      <Camera className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* 第二排：商品名稱 */}
                <div>
                  <label className="block text-xs font-black mb-1.5 text-slate-700">
                    {t('productName')}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={auth.role !== "admin" && editingId}
                    className="w-full px-3 py-2 border-2 rounded-xl text-sm font-bold focus:border-[#0058a3] outline-none min-w-0"
                  />
                </div>

                {/* 第三排：溫層與存放地點 */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="min-w-0">
                    <label className="block text-xs font-black mb-1.5 text-slate-700 truncate">
                      {t('tempCategory')}
                    </label>
                    <div className="flex bg-gray-100 p-1 rounded-xl w-full">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, category: "room_temp" })
                        }
                        className={`flex-1 py-1.5 text-xs font-black rounded-lg flex items-center justify-center truncate ${
                          formData.category === "room_temp"
                            ? "bg-[#0058a3] text-white"
                            : "text-gray-500"
                        }`}
                      >
                        {t('roomTemp')}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, category: "frozen" })
                        }
                        className={`flex-1 py-1.5 text-xs font-black rounded-lg flex items-center justify-center truncate ${
                          formData.category === "frozen"
                            ? "bg-[#0058a3] text-white"
                            : "text-gray-500"
                        }`}
                      >
                        {t('frozen')}
                      </button>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <label className="block text-xs font-black mb-1.5 text-slate-700 truncate">
                      {t('location')}
                    </label>
                    <select
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border-2 rounded-xl text-sm font-bold focus:border-[#0058a3] outline-none min-w-0"
                    >
                      <option value="">{t('pleaseSelect')}</option>
                      {locations.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 第四排：日期 */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="min-w-0">
                    <label className="block text-xs font-black mb-1.5 text-slate-700 truncate">
                      {t('receiveDate')}
                    </label>
                    <input
                      type="date"
                      name="receiveDate"
                      required
                      value={formData.receiveDate}
                      onChange={handleInputChange}
                      disabled={auth.role !== "admin" && editingId}
                      className="w-full px-2 py-2 border-2 rounded-xl text-xs sm:text-sm tracking-tighter sm:tracking-normal font-bold focus:border-[#0058a3] outline-none min-w-0 bg-transparent"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="block text-xs font-black mb-1.5 text-slate-700 truncate">
                      {t('expiryDate')}
                    </label>
                    <input
                      type="date"
                      name="expiryDate"
                      required
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      disabled={auth.role !== "admin" && editingId}
                      className="w-full px-2 py-2 border-2 border-[#0058a3] bg-[#0058a3]/5 rounded-xl text-xs sm:text-sm tracking-tighter sm:tracking-normal font-black focus:border-[#0058a3] outline-none min-w-0"
                    />
                  </div>
                </div>

                {/* 第五排：數量與提醒設定 */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="min-w-0">
                    <label className="block text-xs font-black mb-1.5 text-slate-700 truncate">
                      {t('qty')}
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      min="0"
                      required
                      value={formData.quantity}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border-2 rounded-xl text-sm font-bold bg-[#FBD914]/10 focus:border-[#0058a3] outline-none min-w-0"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="block text-xs font-black mb-1.5 text-slate-700 truncate">
                      {t('reminderDays')}
                    </label>
                    <input
                      type="number"
                      name="reminderDays"
                      min="0"
                      max="365"
                      required
                      value={formData.reminderDays}
                      onChange={handleInputChange}
                      disabled={auth.role !== "admin" && editingId}
                      className="w-full px-3 py-2 border-2 rounded-xl text-sm font-bold focus:border-[#0058a3] outline-none min-w-0"
                    />
                  </div>
                  <div className="bg-gray-50 border-2 rounded-xl p-2 flex flex-col justify-center min-w-0">
                    <label className="flex items-center gap-1.5 text-[10px] font-black text-slate-700 mb-1.5 cursor-pointer truncate">
                      <input
                        type="checkbox"
                        name="hasSecondReminder"
                        checked={formData.hasSecondReminder}
                        onChange={handleInputChange}
                        disabled={auth.role !== "admin" && editingId}
                        className="w-3 h-3 accent-[#0058a3] shrink-0"
                      />{" "}
                      {t('secondReminder')}
                    </label>
                    {formData.hasSecondReminder ? (
                      <input
                        type="number"
                        name="reminderDays2"
                        min="0"
                        max="365"
                        required
                        value={formData.reminderDays2}
                        onChange={handleInputChange}
                        disabled={auth.role !== "admin" && editingId}
                        className="w-full px-2 py-1 border border-gray-300 rounded-lg text-xs font-bold outline-none min-w-0"
                      />
                    ) : (
                      <div className="text-[10px] text-gray-400 font-bold text-center truncate">
                        {t('notEnabled')}
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-4 bg-gray-50 flex gap-3 justify-end border-t shrink-0">
              <button
                type="button"
                onClick={closeModal}
                className="px-6 py-3 text-slate-600 bg-white border-2 font-black rounded-xl text-sm flex items-center justify-center"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                form="productForm"
                className="flex-1 px-6 py-3 bg-[#0058a3] text-[#FBD914] font-black rounded-xl shadow-md flex justify-center items-center gap-2"
              >
                <Save className="w-5 h-5" /> {t('saveData')}
              </button>
            </div>

          </div>
        </div>
      )}

      {isAuditOpen && auth.role === "admin" && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-[95] flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh]">
            <div className="p-4 bg-[#0058a3] text-white flex justify-between items-center shrink-0">
              <div>
                <h2 className="text-lg sm:text-xl font-black flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#FBD914]" /> {t('auditLogTitle')}
                </h2>
                <p className="text-[11px] text-white/80 mt-0.5">{t('auditLogSubtitle')}</p>
              </div>
              <button
                onClick={() => setIsAuditOpen(false)}
                className="p-2 hover:bg-white/20 rounded-full flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 border-b space-y-2 shrink-0">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{t('auditDateStart')}</label>
                  <input
                    type="date"
                    min={getDateOffsetStr(-AUDIT_RETENTION_DAYS)}
                    max={getTodayStr()}
                    value={auditStartDate}
                    onChange={(e) => setAuditStartDate(e.target.value)}
                    className="w-full px-2 py-1.5 border rounded-lg text-xs font-bold bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{t('auditDateEnd')}</label>
                  <input
                    type="date"
                    min={getDateOffsetStr(-AUDIT_RETENTION_DAYS)}
                    max={getTodayStr()}
                    value={auditEndDate}
                    onChange={(e) => setAuditEndDate(e.target.value)}
                    className="w-full px-2 py-1.5 border rounded-lg text-xs font-bold bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{t('empId')}</label>
                  <input
                    type="text"
                    placeholder={t('auditEmpPlaceholder')}
                    value={auditEmpFilter}
                    onChange={(e) => setAuditEmpFilter(e.target.value)}
                    className="w-full px-2 py-1.5 border rounded-lg text-xs font-bold bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{t('auditColAction')}</label>
                  <select
                    value={auditActionFilter}
                    onChange={(e) => setAuditActionFilter(e.target.value)}
                    className="w-full px-2 py-1.5 border rounded-lg text-xs font-bold bg-white"
                  >
                    <option value="all">{t('auditAllActions')}</option>
                    <option value="add">{t('auditActionAdd')}</option>
                    <option value="merge">{t('auditActionMerge')}</option>
                    <option value="edit">{t('auditActionEdit')}</option>
                    <option value="restore">{t('auditActionRestore')}</option>
                    <option value="qty_minus">{t('auditActionQtyMinus')}</option>
                    <option value="mark_sold_out">{t('auditActionMarkSoldOut')}</option>
                    <option value="split">{t('auditActionSplit')}</option>
                    <option value="delete">{t('auditActionDelete')}</option>
                    <option value="bulk_delete">{t('auditActionBulkDelete')}</option>
                    <option value="import">{t('auditActionImport')}</option>
                    <option value="import_retry">{t('auditActionImportRetry')}</option>
                    <option value="location_rename">{t('auditActionLocationRename')}</option>
                    <option value="user_add">{t('auditActionUserAdd')}</option>
                    <option value="user_delete">{t('auditActionUserDelete')}</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t('auditKeywordPlaceholder')}
                  value={auditKeyword}
                  onChange={(e) => setAuditKeyword(e.target.value)}
                  className="flex-1 px-3 py-1.5 border rounded-lg text-xs font-bold bg-white"
                />
                <button
                  type="button"
                  onClick={() => fetchAuditLogs({ startStr: auditStartDate, endStr: auditEndDate, loadMore: false })}
                  disabled={auditLoading}
                  className="px-4 py-1.5 bg-[#0058a3] text-[#FBD914] font-black text-xs rounded-lg flex items-center gap-1 disabled:opacity-50"
                >
                  {auditLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                  {t('auditSearchBtn')}
                </button>
              </div>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-2">
              {(() => {
                const empQ = auditEmpFilter.trim().toLowerCase();
                const kwQ = auditKeyword.trim().toLowerCase();
                const visibleLogs = auditLogs.filter((log) => {
                  if (auditActionFilter !== "all" && log.action !== auditActionFilter) return false;
                  if (empQ && !String(log.empId || "").toLowerCase().includes(empQ) && !String(log.actor || "").toLowerCase().includes(empQ)) return false;
                  if (kwQ && !String(log.productName || "").toLowerCase().includes(kwQ) && !String(log.barcode || "").toLowerCase().includes(kwQ)) return false;
                  return true;
                });

                if (auditLoading && auditLogs.length === 0) {
                  return (
                    <div className="text-center py-12 text-gray-400 font-bold text-sm">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#0058a3] mb-2" />
                      {t('loading')}
                    </div>
                  );
                }

                if (visibleLogs.length === 0) {
                  return (
                    <div className="text-center py-12 text-gray-400 font-bold text-sm">
                      {t('auditNoRecords')}
                    </div>
                  );
                }

                return (
                  <>
                    {visibleLogs.map((log) => (
                      <div key={log.id} className="p-3 bg-white border rounded-xl shadow-sm text-xs space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-blue-50 text-[#0058a3] font-black">
                              {getAuditActionLabel(log.action)}
                            </span>
                            <span className="font-bold text-slate-700">{log.actor || log.empId || "—"}</span>
                          </div>
                          <span className="text-gray-400 font-mono">
                            {formatTaiwanDateTime(log.createdAt || log.createdAtMs || log.createdAtIso) || "—"}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-600">
                          {log.productName && <span className="font-bold text-slate-800">{log.productName}</span>}
                          {log.barcode && <span className="font-mono text-gray-400">#{log.barcode}</span>}
                          {log.expiryDate && <span>{t('auditColExpiry')}: {log.expiryDate}</span>}
                          {log.location && <span>{t('auditColLocation')}: {log.location}</span>}
                          {log.qtyBefore !== null && log.qtyAfter !== null && (
                            <span className="font-black text-[#0058a3]">
                              {t('auditColQty')}: {log.qtyBefore} → {log.qtyAfter}
                            </span>
                          )}
                        </div>
                        {log.note && <div className="text-[11px] text-gray-500">{log.note}</div>}
                      </div>
                    ))}
                    {auditHasMore && (
                      <div className="pt-2 text-center">
                        <button
                          type="button"
                          onClick={() => fetchAuditLogs({ startStr: auditStartDate, endStr: auditEndDate, loadMore: true })}
                          disabled={auditLoading}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                        >
                          {auditLoading ? t('loading') : t('auditLoadMore')}
                        </button>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {importPreview && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-[96] flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh]">
            <div className="p-4 bg-[#0058a3] text-white flex justify-between items-center shrink-0">
              <div>
                <h2 className="text-lg font-black flex items-center gap-2">
                  <FileUp className="w-5 h-5 text-[#FBD914]" /> {t('importPreviewTitle')}
                </h2>
                <p className="text-[11px] text-white/80 mt-0.5 truncate max-w-md">
                  {t('importPreviewFile')}: {importPreview.fileName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setImportPreview(null)}
                className="p-2 hover:bg-white/20 rounded-full flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-4">
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center">
                <div className="p-2 rounded-xl bg-slate-100">
                  <div className="text-lg font-black text-slate-800">{importPreview.totalRows}</div>
                  <div className="text-[10px] font-bold text-slate-500">{t('importPreviewTotalRows')}</div>
                </div>
                <div className="p-2 rounded-xl bg-blue-50">
                  <div className="text-lg font-black text-[#0058a3]">{importPreview.aggregatedCount}</div>
                  <div className="text-[10px] font-bold text-[#0058a3]">{t('importPreviewAggCount')}</div>
                </div>
                <div className="p-2 rounded-xl bg-emerald-50">
                  <div className="text-lg font-black text-emerald-700">{importPreview.addedCount}</div>
                  <div className="text-[10px] font-bold text-emerald-700">{t('importPreviewAdd')}</div>
                </div>
                <div className="p-2 rounded-xl bg-indigo-50">
                  <div className="text-lg font-black text-indigo-700">{importPreview.mergedCount}</div>
                  <div className="text-[10px] font-bold text-indigo-700">{t('importPreviewMerge')}</div>
                </div>
                <div className="p-2 rounded-xl bg-red-50">
                  <div className="text-lg font-black text-red-700">{importPreview.skippedCount}</div>
                  <div className="text-[10px] font-bold text-red-700">{t('importPreviewSkip')}</div>
                </div>
              </div>

              {(importPreview.blankLocationCount > 0 || importPreview.nameMismatchCount > 0) && (
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  {importPreview.blankLocationCount > 0 && (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800">
                      {t('importPreviewBlankLoc')}: {importPreview.blankLocationCount}
                    </span>
                  )}
                  {importPreview.nameMismatchCount > 0 && (
                    <span className="px-2.5 py-1 rounded-lg bg-orange-50 border border-orange-200 text-orange-800">
                      {t('importPreviewNameMismatch')}: {importPreview.nameMismatchCount}
                    </span>
                  )}
                </div>
              )}

              {importPreview.skippedRows.length > 0 && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs">
                  <div className="font-black text-red-800 mb-1.5">{t('importPreviewSkipReasons')}</div>
                  <ul className="list-disc pl-5 space-y-0.5 text-red-700">
                    {(showAllSkipReasons ? importPreview.skippedRows : importPreview.skippedRows.slice(0, 10)).map((s, idx) => (
                      <li key={idx}>
                        Row {s.rowNumber}: {s.reason}
                      </li>
                    ))}
                  </ul>
                  {importPreview.skippedRows.length > 10 && (
                    <button
                      type="button"
                      onClick={() => setShowAllSkipReasons((prev) => !prev)}
                      className="mt-2 text-red-800 underline font-bold"
                    >
                      {showAllSkipReasons
                        ? t('importPreviewCollapse')
                        : t('importPreviewExpandAll', { count: importPreview.skippedRows.length })}
                    </button>
                  )}
                </div>
              )}

              <div>
                <h3 className="text-xs font-black text-slate-700 mb-2">{t('importPreviewDetailTitle')}</h3>
                <div className="space-y-1.5">
                  {importPreview.previewRows.map((row, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl border bg-slate-50 text-xs flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-bold text-slate-800 truncate">
                          #{row.rowNumber} {row.name} <span className="font-mono text-gray-400">({row.barcode})</span>
                        </div>
                        <div className="text-[11px] text-gray-500">
                          {t('expiryShort')}: {row.expiryDate} · {t('qty')}: {row.quantity} · {row.location || t('locationUnassigned')}
                          {row.reason ? ` · ${row.reason}` : ""}
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded font-black text-[11px] shrink-0 ${
                          row.actionType === "add"
                            ? "bg-emerald-100 text-emerald-800"
                            : row.actionType === "merge"
                            ? "bg-indigo-100 text-indigo-800"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {row.actionType === "add"
                          ? t('importPreviewActionAdd')
                          : row.actionType === "merge"
                          ? t('importPreviewActionMerge')
                          : t('importPreviewActionSkip')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t flex gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setImportPreview(null)}
                disabled={isImporting}
                className="px-5 py-3 min-h-[44px] bg-white border-2 text-slate-600 font-black rounded-xl text-sm"
              >
                {t('cancel')}
              </button>
              <button
                type="button"
                onClick={handleConfirmImport}
                disabled={isImporting || importPreview.aggregatedCount === 0}
                className="flex-1 px-5 py-3 min-h-[44px] bg-[#0058a3] text-[#FBD914] font-black rounded-xl text-sm shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isImporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                {t('importPreviewConfirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
