import productOne from "../商品圖片/product-1.jpg";
import productTwo from "../商品圖片/product-2.jpg";
import productThree from "../商品圖片/product-3.jpg";
import experienceOne from "../經歷圖片/experience-1.jpg";
import experienceTwo from "../經歷圖片/experience-2.jpg";
import experienceThree from "../經歷圖片/experience-3.jpg";

export const profile = {
  siteName: "自我介紹",
  name: "楊孟偉",
  role: "金環科技負責人",
  intro: "我是金環科技負責人",
  email: "paul9s@yahoo.com.tw",
  socialLink: "#",
};

export const products = [
  {
    id: "product-1",
    name: "科技顧問服務",
    image: productOne,
    summary: "協助企業釐清需求，規劃更有效率的數位工具與流程。",
    detail:
      "從現況盤點、需求訪談到方案規劃，協助客戶找到適合自己的技術方向，避免盲目導入系統造成資源浪費。",
    audience: "需要導入數位工具、改善工作流程或評估技術方案的企業與團隊。",
    pricing: "依專案需求報價，可先安排初步諮詢。",
  },
  {
    id: "product-2",
    name: "系統規劃與整合",
    image: productTwo,
    summary: "把分散的資訊、工具與流程整理成更容易管理的系統架構。",
    detail:
      "針對內部管理、資料整理、客戶服務或營運流程，規劃合適的系統結構，並協助評估後續建置方式。",
    audience: "有內部管理需求、資料整合需求或流程自動化需求的中小企業。",
    pricing: "可採顧問合作、階段式專案或長期配合。",
  },
  {
    id: "product-3",
    name: "品牌網站建置",
    image: productThree,
    summary: "建立簡潔、專業、容易維護的品牌網站，提升對外形象。",
    detail:
      "從網站架構、內容區塊、視覺風格到前端頁面製作，協助建立能清楚介紹品牌、商品與經歷的網站。",
    audience: "個人品牌、工作室、顧問、創業者與需要形象網站的公司。",
    pricing: "依頁面數量與功能需求報價。",
  },
];

export const experiences = [
  {
    id: "experience-1",
    title: "企業需求訪談與規劃",
    image: experienceOne,
    summary: "透過討論與分析，協助團隊找到真正需要解決的問題。",
    story:
      "在專案初期與客戶進行需求訪談，整理現有流程與痛點，並將模糊想法轉化成可執行的建議與開發方向。",
    year: "2024",
    result: "完成需求整理、流程盤點與初步方案規劃。",
  },
  {
    id: "experience-2",
    title: "簡報提案與專案溝通",
    image: experienceTwo,
    summary: "用清楚的簡報與溝通方式，讓團隊理解專案方向。",
    story:
      "將技術內容轉化成容易理解的說明，協助不同角色對齊目標、時程與執行方式，降低溝通成本。",
    year: "2025",
    result: "提升專案共識，讓後續執行更順利。",
  },
  {
    id: "experience-3",
    title: "商務合作與客戶服務",
    image: experienceThree,
    summary: "重視合作信任與後續服務，建立長期合作關係。",
    story:
      "從合作洽談到交付後的追蹤，持續關注客戶實際使用狀況，並依照回饋調整後續支援。",
    year: "2026",
    result: "建立穩定合作模式，提升客戶滿意度。",
  },
];
