import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Chip,
  Slider,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPalette,
  faWandMagicSparkles,
  faFillDrip,
  faPaintbrush,
  faRainbow,
  faEraser,
  faPen,
  faEye,
  faRotateLeft,
  faTrash,
  faDownload,
  faStar,
} from '@fortawesome/free-solid-svg-icons';
import confetti from 'canvas-confetti';
import { translations } from '../utils/translations';
import { speakText } from '../utils/speechHelper';

const PALETTE = [
  { name: 'Red', te: 'ఎరుపు', hi: 'लाल', hex: '#FF4D6D' },
  { name: 'Orange', te: 'నారింజ', hi: 'नारंगी', hex: '#FF8500' },
  { name: 'Yellow', te: 'పసుపు', hi: 'पीला', hex: '#FFD166' },
  { name: 'Green', te: 'ఆకుపచ్చ', hi: 'हरा', hex: '#06D6A0' },
  { name: 'Blue', te: 'నీలం', hi: 'नीला', hex: '#118AB2' },
  { name: 'Purple', te: 'ఊదా', hi: 'बैंगनी', hex: '#8338EC' },
  { name: 'Pink', te: 'గులాబీ', hi: 'गुलाबी', hex: '#FF6B9D' },
  { name: 'Brown', te: 'గోధుమ', hi: 'भूरा', hex: '#8D5524' },
  { name: 'Black', te: 'నలుపు', hi: 'काला', hex: '#2D3142' },
];

const STAMPS = ['⭐', '❤️', '🌸', '🦋', '🎈', '👑'];

const TEMPLATES = [
  { id: 'apple', label: { en: 'Apple', te: 'ఆపిల్', hi: 'सेब' }, emoji: '🍎' },
  { id: 'house', label: { en: 'House', te: 'ఇల్లు', hi: 'घर' }, emoji: '🏠' },
  { id: 'star', label: { en: 'Star', te: 'నక్షత్రం', hi: 'तारा' }, emoji: '⭐' },
  { id: 'sun', label: { en: 'Sun', te: 'సూర్యుడు', hi: 'सूरज' }, emoji: '☀️' },
  { id: 'fish', label: { en: 'Fish', te: 'చేప', hi: 'मछली' }, emoji: '🐟' },
  { id: 'butterfly', label: { en: 'Butterfly', te: 'సీతాకోకచిలుక', hi: 'तितली' }, emoji: '🦋' },
  { id: 'flower', label: { en: 'Flower', te: 'పువ్వు', hi: 'फूल' }, emoji: '🌸' },
  { id: 'rocket', label: { en: 'Rocket', te: 'రాకెట్', hi: 'रॉकेट' }, emoji: '🚀' },
  { id: 'tree', label: { en: 'Tree', te: 'చెట్టు', hi: 'पेड़' }, emoji: '🌳' },
  { id: 'car', label: { en: 'Car', te: 'కారు', hi: 'कार' }, emoji: '🚗' },
  { id: 'icecream', label: { en: 'Ice Cream', te: 'ఐస్ క్రీమ్', hi: 'आइसक्रीम' }, emoji: '🍦' },
  { id: 'boat', label: { en: 'Boat', te: 'పడవ', hi: 'नाव' }, emoji: '⛵' },
  { id: 'blank', label: { en: 'Blank', te: 'ఖాళీ', hi: 'खाली' }, emoji: '📄' },
];

const REFERENCE_GUIDES = {
  apple: {
    tips: [
      { part: { en: 'Apple', te: 'ఆపిల్', hi: 'सेब' }, hex: '#FF4D6D', name: 'Red', te: 'ఎరుపు', hi: 'लाल' },
      { part: { en: 'Leaf', te: 'ఆకు', hi: 'पत्ता' }, hex: '#06D6A0', name: 'Green', te: 'ఆకుపచ్చ', hi: 'हरा' },
      { part: { en: 'Stem', te: 'కాండం', hi: 'डंठल' }, hex: '#8D5524', name: 'Brown', te: 'గోధుమ', hi: 'भूरा' },
    ],
  },
  house: {
    tips: [
      { part: { en: 'Roof', te: 'పైకప్పు', hi: 'छत' }, hex: '#FF4D6D', name: 'Red', te: 'ఎరుపు', hi: 'लाल' },
      { part: { en: 'Walls', te: 'గోడలు', hi: 'दीवारें' }, hex: '#FFD166', name: 'Yellow', te: 'పసుపు', hi: 'पीला' },
      { part: { en: 'Door', te: 'తలుపు', hi: 'दरवाज़ा' }, hex: '#8D5524', name: 'Brown', te: 'గోధుమ', hi: 'भूरा' },
      { part: { en: 'Windows', te: 'కిటికీలు', hi: 'खिड़कियाँ' }, hex: '#118AB2', name: 'Blue', te: 'నీలం', hi: 'नीला' },
    ],
  },
  star: {
    tips: [
      { part: { en: 'Star', te: 'నక్షత్రం', hi: 'तारा' }, hex: '#FFD166', name: 'Yellow', te: 'పసుపు', hi: 'पीला' },
      { part: { en: 'Sparkle', te: 'మెరుపు', hi: 'चमक' }, hex: '#FF8500', name: 'Orange', te: 'నారింజ', hi: 'नारंगी' },
    ],
  },
  sun: {
    tips: [
      { part: { en: 'Sun', te: 'సూర్యుడు', hi: 'सूरज' }, hex: '#FFD166', name: 'Yellow', te: 'పసుపు', hi: 'पीला' },
      { part: { en: 'Rays', te: 'కిరణాలు', hi: 'किरणें' }, hex: '#FF8500', name: 'Orange', te: 'నారింజ', hi: 'नारंगी' },
    ],
  },
  fish: {
    tips: [
      { part: { en: 'Body', te: 'శరీరం', hi: 'शरीर' }, hex: '#118AB2', name: 'Blue', te: 'నీలం', hi: 'नीला' },
      { part: { en: 'Tail', te: 'తోక', hi: 'पूँछ' }, hex: '#FF8500', name: 'Orange', te: 'నారింజ', hi: 'नारंगी' },
      { part: { en: 'Eye', te: 'కన్ను', hi: 'आँख' }, hex: '#2D3142', name: 'Black', te: 'నలుపు', hi: 'काला' },
    ],
  },
  butterfly: {
    tips: [
      { part: { en: 'Top Wings', te: 'పై రెక్కలు', hi: 'ऊपरी पंख' }, hex: '#FF6B9D', name: 'Pink', te: 'గులాబీ', hi: 'गुलाबी' },
      { part: { en: 'Bottom Wings', te: 'కింది రెక్కలు', hi: 'निचले पंख' }, hex: '#8338EC', name: 'Purple', te: 'ఊదా', hi: 'बैंगनी' },
      { part: { en: 'Body', te: 'శరీరం', hi: 'शरीर' }, hex: '#FFD166', name: 'Yellow', te: 'పసుపు', hi: 'पीला' },
    ],
  },
  flower: {
    tips: [
      { part: { en: 'Petals', te: 'రేకులు', hi: 'पंखुड़ियाँ' }, hex: '#FF6B9D', name: 'Pink', te: 'గులాబీ', hi: 'गुलाबी' },
      { part: { en: 'Center', te: 'మధ్యభాగం', hi: 'बीच का भाग' }, hex: '#FFD166', name: 'Yellow', te: 'పసుపు', hi: 'पीला' },
      { part: { en: 'Stem & Leaves', te: 'ఆకులు', hi: 'पत्ते' }, hex: '#06D6A0', name: 'Green', te: 'ఆకుపచ్చ', hi: 'हरा' },
    ],
  },
  rocket: {
    tips: [
      { part: { en: 'Nose', te: 'పై భాగం', hi: 'सिरा' }, hex: '#FF4D6D', name: 'Red', te: 'ఎరుపు', hi: 'लाल' },
      { part: { en: 'Body', te: 'శరీరం', hi: 'मुख्य भाग' }, hex: '#118AB2', name: 'Blue', te: 'నీలం', hi: 'नीला' },
      { part: { en: 'Flame', te: 'మంట', hi: 'आग' }, hex: '#FF8500', name: 'Orange', te: 'నారింజ', hi: 'नारंगी' },
    ],
  },
  tree: {
    tips: [
      { part: { en: 'Leaves', te: 'ఆకులు', hi: 'पत्ते' }, hex: '#06D6A0', name: 'Green', te: 'ఆకుపచ్చ', hi: 'हरा' },
      { part: { en: 'Trunk', te: 'కాండం', hi: 'तना' }, hex: '#8D5524', name: 'Brown', te: 'గోధుమ', hi: 'भूरा' },
    ],
  },
  car: {
    tips: [
      { part: { en: 'Body', te: 'కారు భాగం', hi: 'कार' }, hex: '#FF4D6D', name: 'Red', te: 'ఎరుపు', hi: 'लाल' },
      { part: { en: 'Window', te: 'కిటికీ', hi: 'खिड़की' }, hex: '#118AB2', name: 'Blue', te: 'నీలం', hi: 'नीला' },
      { part: { en: 'Wheels', te: 'చక్రాలు', hi: 'पहिए' }, hex: '#2D3142', name: 'Black', te: 'నలుపు', hi: 'काला' },
    ],
  },
  icecream: {
    tips: [
      { part: { en: 'Top Scoop', te: 'పై స్కూప్', hi: 'ऊपरी स्कूप' }, hex: '#FF6B9D', name: 'Pink', te: 'గులాబీ', hi: 'गुलाबी' },
      { part: { en: 'Bottom Scoop', te: 'కింది స్కూప్', hi: 'निचला स्कूप' }, hex: '#06D6A0', name: 'Green', te: 'ఆకుపచ్చ', hi: 'हरा' },
      { part: { en: 'Cone', te: 'కోన్', hi: 'कोन' }, hex: '#FFD166', name: 'Yellow', te: 'పసుపు', hi: 'पीला' },
    ],
  },
  boat: {
    tips: [
      { part: { en: 'Sail', te: 'తెరచాప', hi: 'पाल' }, hex: '#FF8500', name: 'Orange', te: 'నారింజ', hi: 'नारंगी' },
      { part: { en: 'Boat', te: 'పడవ', hi: 'नाव' }, hex: '#118AB2', name: 'Blue', te: 'నీలం', hi: 'नीला' },
    ],
  },
};

function ReferenceIllustration({ templateId }) {
  return (
    <svg viewBox="0 0 260 220" width="100%" height="185" style={{ maxWidth: 245 }}>
      {templateId === 'apple' && (
        <g>
          <path d="M 130 62 C 185 38, 198 152, 130 176 C 62 152, 75 38, 130 62 Z" fill="#FF4D6D" stroke="#2D3142" strokeWidth="3.5" />
          <path d="M 130 62 Q 136 32 148 26" fill="none" stroke="#8D5524" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="155" cy="42" rx="18" ry="9" transform="rotate(-25 155 42)" fill="#06D6A0" stroke="#2D3142" strokeWidth="3" />
        </g>
      )}
      {templateId === 'house' && (
        <g>
          <rect x="65" y="100" width="130" height="90" fill="#FFD166" stroke="#2D3142" strokeWidth="3.5" />
          <polygon points="48,100 130,30 212,100" fill="#FF4D6D" stroke="#2D3142" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="114" y="136" width="32" height="54" fill="#8D5524" stroke="#2D3142" strokeWidth="3" />
          <rect x="78" y="116" width="24" height="24" fill="#118AB2" stroke="#2D3142" strokeWidth="3" />
          <rect x="158" y="116" width="24" height="24" fill="#118AB2" stroke="#2D3142" strokeWidth="3" />
        </g>
      )}
      {templateId === 'star' && (
        <g>
          <polygon points="130,22 154,78 214,84 168,124 182,184 130,152 78,184 92,124 46,84 106,78" fill="#FFD166" stroke="#FF8500" strokeWidth="4" strokeLinejoin="round" />
        </g>
      )}
      {templateId === 'sun' && (
        <g>
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI) / 6;
            return (
              <line
                key={i}
                x1={130 + Math.cos(angle) * 56}
                y1={110 + Math.sin(angle) * 56}
                x2={130 + Math.cos(angle) * 84}
                y2={110 + Math.sin(angle) * 84}
                stroke="#FF8500"
                strokeWidth="6"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="130" cy="110" r="44" fill="#FFD166" stroke="#FF8500" strokeWidth="4" />
        </g>
      )}
      {templateId === 'fish' && (
        <g>
          <polygon points="175,110 218,74 218,146" fill="#FF8500" stroke="#2D3142" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="115" cy="110" rx="68" ry="42" fill="#118AB2" stroke="#2D3142" strokeWidth="3.5" />
          <circle cx="76" cy="98" r="8" fill="#FFFFFF" stroke="#2D3142" strokeWidth="2.5" />
          <circle cx="74" cy="98" r="4" fill="#2D3142" />
        </g>
      )}
      {templateId === 'butterfly' && (
        <g>
          <ellipse cx="86" cy="82" rx="38" ry="28" fill="#FF6B9D" stroke="#2D3142" strokeWidth="3" />
          <ellipse cx="174" cy="82" rx="38" ry="28" fill="#FF6B9D" stroke="#2D3142" strokeWidth="3" />
          <ellipse cx="92" cy="136" rx="30" ry="24" fill="#8338EC" stroke="#2D3142" strokeWidth="3" />
          <ellipse cx="168" cy="136" rx="30" ry="24" fill="#8338EC" stroke="#2D3142" strokeWidth="3" />
          <rect x="122" y="64" width="16" height="92" rx="8" fill="#FFD166" stroke="#2D3142" strokeWidth="3" />
        </g>
      )}
      {templateId === 'flower' && (
        <g>
          <rect x="125" y="108" width="10" height="82" fill="#06D6A0" stroke="#2D3142" strokeWidth="2.5" />
          <ellipse cx="152" cy="152" rx="18" ry="9" transform="rotate(-20 152 152)" fill="#06D6A0" stroke="#2D3142" strokeWidth="2.5" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={130 + Math.cos(rad) * 34}
                cy={80 + Math.sin(rad) * 34}
                r="20"
                fill="#FF6B9D"
                stroke="#2D3142"
                strokeWidth="3"
              />
            );
          })}
          <circle cx="130" cy="80" r="22" fill="#FFD166" stroke="#2D3142" strokeWidth="3" />
        </g>
      )}
      {templateId === 'rocket' && (
        <g>
          <polygon points="104,158 130,202 156,158" fill="#FF8500" stroke="#2D3142" strokeWidth="3" />
          <polygon points="96,120 72,158 96,154" fill="#FF4D6D" stroke="#2D3142" strokeWidth="3" />
          <polygon points="164,120 188,158 164,154" fill="#FF4D6D" stroke="#2D3142" strokeWidth="3" />
          <rect x="96" y="72" width="68" height="86" rx="10" fill="#118AB2" stroke="#2D3142" strokeWidth="3.5" />
          <polygon points="96,72 130,24 164,72" fill="#FF4D6D" stroke="#2D3142" strokeWidth="3.5" />
          <circle cx="130" cy="108" r="16" fill="#FFD166" stroke="#2D3142" strokeWidth="3" />
        </g>
      )}
      {templateId === 'tree' && (
        <g>
          <rect x="112" y="122" width="36" height="72" fill="#8D5524" stroke="#2D3142" strokeWidth="3.5" />
          <circle cx="96" cy="94" r="36" fill="#06D6A0" stroke="#2D3142" strokeWidth="3.5" />
          <circle cx="164" cy="94" r="36" fill="#06D6A0" stroke="#2D3142" strokeWidth="3.5" />
          <circle cx="130" cy="64" r="42" fill="#06D6A0" stroke="#2D3142" strokeWidth="3.5" />
        </g>
      )}
      {templateId === 'car' && (
        <g>
          <path d="M 74 102 L 94 64 L 166 64 L 186 102 Z" fill="#118AB2" stroke="#2D3142" strokeWidth="3.5" />
          <rect x="44" y="102" width="172" height="46" rx="14" fill="#FF4D6D" stroke="#2D3142" strokeWidth="3.5" />
          <circle cx="84" cy="152" r="22" fill="#2D3142" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="176" cy="152" r="22" fill="#2D3142" stroke="#FFFFFF" strokeWidth="3" />
        </g>
      )}
      {templateId === 'icecream' && (
        <g>
          <polygon points="94,114 166,114 130,198" fill="#FFD166" stroke="#2D3142" strokeWidth="3.5" />
          <circle cx="130" cy="94" r="34" fill="#06D6A0" stroke="#2D3142" strokeWidth="3.5" />
          <circle cx="130" cy="54" r="28" fill="#FF6B9D" stroke="#2D3142" strokeWidth="3.5" />
        </g>
      )}
      {templateId === 'boat' && (
        <g>
          <polygon points="130,30 130,132 192,132" fill="#FF8500" stroke="#2D3142" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="122,50 122,132 76,132" fill="#FFD166" stroke="#2D3142" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="52,140 208,140 184,182 76,182" fill="#118AB2" stroke="#2D3142" strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}

function drawTemplateOutline(ctx, templateId, width, height) {
  ctx.save();
  ctx.strokeStyle = '#2D3142';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const cx = width / 2;
  const cy = height / 2;

  if (templateId === 'apple') {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 55);
    ctx.bezierCurveTo(cx + 90, cy - 90, cx + 105, cy + 60, cx, cy + 95);
    ctx.bezierCurveTo(cx - 105, cy + 60, cx - 90, cy - 90, cx, cy - 55);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - 55);
    ctx.quadraticCurveTo(cx + 8, cy - 95, cx + 24, cy - 102);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 32, cy - 82, 24, 12, -0.5, 0, Math.PI * 2);
    ctx.stroke();
  } else if (templateId === 'house') {
    ctx.strokeRect(cx - 100, cy - 10, 200, 130);
    ctx.beginPath();
    ctx.moveTo(cx - 120, cy - 10);
    ctx.lineTo(cx, cy - 115);
    ctx.lineTo(cx + 120, cy - 10);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeRect(cx - 24, cy + 45, 48, 75);
    ctx.strokeRect(cx - 76, cy + 18, 36, 36);
    ctx.strokeRect(cx + 40, cy + 18, 36, 36);
  } else if (templateId === 'star') {
    ctx.beginPath();
    const spikes = 5;
    const outerR = 115;
    const innerR = 52;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  } else if (templateId === 'sun') {
    ctx.beginPath();
    ctx.arc(cx, cy, 65, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * 80, cy + Math.sin(angle) * 80);
      ctx.lineTo(cx + Math.cos(angle) * 118, cy + Math.sin(angle) * 118);
      ctx.stroke();
    }
  } else if (templateId === 'fish') {
    ctx.beginPath();
    ctx.ellipse(cx - 20, cy, 98, 58, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 78, cy);
    ctx.lineTo(cx + 132, cy - 48);
    ctx.lineTo(cx + 132, cy + 48);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx - 72, cy - 14, 10, 0, Math.PI * 2);
    ctx.stroke();
  } else if (templateId === 'butterfly') {
    ctx.beginPath();
    ctx.ellipse(cx - 64, cy - 40, 56, 42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 64, cy - 40, 56, 42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx - 52, cy + 42, 44, 34, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 52, cy + 42, 44, 34, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(cx - 14, cy - 72, 28, 144, 14);
    ctx.fill();
    ctx.stroke();
  } else if (templateId === 'flower') {
    ctx.strokeRect(cx - 8, cy + 20, 16, 110);
    ctx.beginPath();
    ctx.ellipse(cx + 34, cy + 82, 28, 12, -0.35, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(angle) * 52, cy - 26 + Math.sin(angle) * 52, 30, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx, cy - 26, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (templateId === 'rocket') {
    ctx.beginPath();
    ctx.moveTo(cx - 32, cy + 75);
    ctx.lineTo(cx, cy + 132);
    ctx.lineTo(cx + 32, cy + 75);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 46, cy + 25);
    ctx.lineTo(cx - 84, cy + 75);
    ctx.lineTo(cx - 46, cy + 75);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 46, cy + 25);
    ctx.lineTo(cx + 84, cy + 75);
    ctx.lineTo(cx + 46, cy + 75);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeRect(cx - 46, cy - 45, 92, 120);
    ctx.beginPath();
    ctx.moveTo(cx - 46, cy - 45);
    ctx.lineTo(cx, cy - 115);
    ctx.lineTo(cx + 46, cy - 45);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy + 8, 22, 0, Math.PI * 2);
    ctx.stroke();
  } else if (templateId === 'tree') {
    ctx.strokeRect(cx - 24, cy + 20, 48, 105);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx - 48, cy - 15, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 48, cy - 15, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - 58, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (templateId === 'car') {
    ctx.beginPath();
    ctx.moveTo(cx - 78, cy - 12);
    ctx.lineTo(cx - 50, cy - 68);
    ctx.lineTo(cx + 50, cy - 68);
    ctx.lineTo(cx + 78, cy - 12);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeRect(cx - 120, cy - 12, 240, 68);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx - 66, cy + 62, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 66, cy + 62, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (templateId === 'icecream') {
    ctx.beginPath();
    ctx.moveTo(cx - 52, cy + 10);
    ctx.lineTo(cx + 52, cy + 10);
    ctx.lineTo(cx, cy + 128);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx, cy - 16, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - 72, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (templateId === 'boat') {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 115);
    ctx.lineTo(cx, cy + 25);
    ctx.lineTo(cx + 88, cy + 25);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - 88);
    ctx.lineTo(cx - 10, cy + 25);
    ctx.lineTo(cx - 72, cy + 25);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 110, cy + 38);
    ctx.lineTo(cx + 110, cy + 38);
    ctx.lineTo(cx + 78, cy + 98);
    ctx.lineTo(cx - 78, cy + 98);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function floodFillCanvas(ctx, startX, startY, fillHex) {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  const x0 = Math.floor(startX);
  const y0 = Math.floor(startY);
  if (x0 < 0 || x0 >= width || y0 < 0 || y0 >= height) return false;

  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const startIdx = (y0 * width + x0) * 4;
  const sr = data[startIdx];
  const sg = data[startIdx + 1];
  const sb = data[startIdx + 2];

  if (sr < 75 && sg < 75 && sb < 85) return false;

  const [fr, fg, fb] = hexToRgb(fillHex);
  if (Math.abs(sr - fr) < 8 && Math.abs(sg - fg) < 8 && Math.abs(sb - fb) < 8) {
    return false;
  }

  const tolerance = 50;
  const visited = new Uint8Array(width * height);
  const stack = new Int32Array(width * height);
  let top = 0;
  stack[top++] = y0 * width + x0;
  visited[y0 * width + x0] = 1;

  while (top > 0) {
    const pos = stack[--top];
    const pxIdx = pos * 4;
    data[pxIdx] = fr;
    data[pxIdx + 1] = fg;
    data[pxIdx + 2] = fb;
    data[pxIdx + 3] = 255;

    const x = pos % width;
    const y = (pos - x) / width;

    const neighbors = [
      x > 0 ? pos - 1 : -1,
      x < width - 1 ? pos + 1 : -1,
      y > 0 ? pos - width : -1,
      y < height - 1 ? pos + width : -1,
    ];

    for (let i = 0; i < 4; i++) {
      const nPos = neighbors[i];
      if (nPos === -1 || visited[nPos]) continue;
      const nIdx = nPos * 4;
      const dr = Math.abs(data[nIdx] - sr);
      const dg = Math.abs(data[nIdx + 1] - sg);
      const db = Math.abs(data[nIdx + 2] - sb);
      if (dr <= tolerance && dg <= tolerance && db <= tolerance) {
        visited[nPos] = 1;
        stack[top++] = nPos;
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return true;
}

export default function KidsDrawingPad({ language, onEarnStar }) {
  const t = translations[language] || translations.en;
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#FF4D6D');
  const [tool, setTool] = useState('fill');
  const [activeStamp, setActiveStamp] = useState('⭐');
  const [brushSize, setBrushSize] = useState(10);
  const [template, setTemplate] = useState('apple');
  const [history, setHistory] = useState([]);
  const hueRef = useRef(0);

  const saveSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL();
    setHistory((prev) => [...prev.slice(-14), dataUrl]);
  }, []);

  const resetCanvas = useCallback(
    (tplId = template) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (tplId !== 'blank') {
        drawTemplateOutline(ctx, tplId, canvas.width, canvas.height);
      }
      saveSnapshot();
    },
    [template, saveSnapshot]
  );

  useEffect(() => {
    resetCanvas('apple');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenerateRandomPicture = () => {
    const drawableTemplates = TEMPLATES.filter((tpl) => tpl.id !== 'blank' && tpl.id !== template);
    const chosen = drawableTemplates[Math.floor(Math.random() * drawableTemplates.length)];
    setTemplate(chosen.id);
    setTool('fill');
    resetCanvas(chosen.id);
    const picName = chosen.label[language] || chosen.label.en;
    speakText(picName, language);
  };

  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (e) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const { x, y } = getCoords(e);

    if (tool === 'fill') {
      const filled = floodFillCanvas(ctx, x, y, color);
      if (filled) saveSnapshot();
      return;
    }

    if (tool === 'stamp') {
      ctx.font = `${Math.max(28, brushSize * 4)}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(activeStamp, x, y);
      saveSnapshot();
      return;
    }

    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing || tool === 'stamp' || tool === 'fill') return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const { x, y } = getCoords(e);

    ctx.lineWidth = tool === 'eraser' ? brushSize * 2 : brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'eraser') {
      ctx.strokeStyle = '#FFFFFF';
    } else if (tool === 'rainbow') {
      hueRef.current = (hueRef.current + 6) % 360;
      ctx.strokeStyle = `hsl(${hueRef.current}, 95%, 55%)`;
    } else {
      ctx.strokeStyle = color;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const endDraw = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    saveSnapshot();
  };

  const handleUndo = () => {
    if (history.length <= 1) return;
    const nextHistory = history.slice(0, -1);
    const prevImg = new Image();
    prevImg.src = nextHistory[nextHistory.length - 1];
    prevImg.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(prevImg, 0, 0);
      setHistory(nextHistory);
    };
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'my-drawing.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleCelebrate = () => {
    confetti({ particleCount: 90, spread: 95, origin: { y: 0.6 } });
    if (onEarnStar) onEarnStar(3);
    speakText(
      language === 'te'
        ? 'అద్భుతం! మీరు చాలా అందమైన బొమ్మ గీశారు!'
        : language === 'hi'
        ? 'बहुत सुंदर! आपने कमाल की ड्राइंग बनाई है!'
        : 'Amazing artwork! You are a true LittleStar artist!',
      language
    );
  };

  const selectColor = (c) => {
    setColor(c.hex);
    if (tool !== 'fill' && tool !== 'pen') {
      setTool('fill');
    }
    const spoken = language === 'te' ? c.te : language === 'hi' ? c.hi : c.name;
    speakText(spoken, language);
  };

  const refGuide = REFERENCE_GUIDES[template];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 3.5 },
          borderRadius: '28px',
          backgroundColor: '#FFFFFF',
          border: '3px solid #E0F7FA',
          boxShadow: '0 10px 30px rgba(45, 49, 66, 0.06)',
        }}
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ color: '#2D3142', mb: 0.5, display: 'flex', alignItems: 'center', gap: 1.2 }}>
              <FontAwesomeIcon icon={faPalette} style={{ color: '#4ECDC4' }} />
              <span>{t.drawingTitle}</span>
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              {t.drawingSubtitle}
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<FontAwesomeIcon icon={faWandMagicSparkles} />}
            onClick={handleGenerateRandomPicture}
            sx={{
              background: 'linear-gradient(135deg, #6C63FF 0%, #FF6B9D 100%)',
              color: '#FFFFFF',
              fontWeight: 700,
            }}
          >
            {t.generatePicBtn}
          </Button>
        </Box>

        {/* Color Palette */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.2, mb: 2 }}>
          {PALETTE.map((c) => (
            <Box
              key={c.hex}
              onClick={() => selectColor(c)}
              title={c[language] || c.name}
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: c.hex,
                cursor: 'pointer',
                border: (tool === 'pen' || tool === 'fill') && color === c.hex ? '4px solid #2D3142' : '3px solid #FFFFFF',
                boxShadow: '0 3px 8px rgba(0,0,0,0.18)',
                transform: (tool === 'pen' || tool === 'fill') && color === c.hex ? 'scale(1.15)' : 'scale(1)',
                transition: 'transform 0.15s ease',
              }}
            />
          ))}

          <Button
            size="small"
            variant={tool === 'fill' ? 'contained' : 'outlined'}
            color="secondary"
            startIcon={<FontAwesomeIcon icon={faFillDrip} />}
            onClick={() => setTool('fill')}
          >
            {t.fillTool}
          </Button>
          <Button
            size="small"
            variant={tool === 'pen' ? 'contained' : 'outlined'}
            startIcon={<FontAwesomeIcon icon={faPaintbrush} />}
            onClick={() => setTool('pen')}
          >
            {t.brushTool}
          </Button>
          <Button
            size="small"
            variant={tool === 'rainbow' ? 'contained' : 'outlined'}
            startIcon={<FontAwesomeIcon icon={faRainbow} />}
            onClick={() => setTool('rainbow')}
            sx={{
              background:
                tool === 'rainbow'
                  ? 'linear-gradient(90deg, #FF4D6D, #FFB703, #06D6A0, #118AB2, #8338EC)'
                  : 'transparent',
              color: tool === 'rainbow' ? '#FFF' : '#2D3142',
              borderColor: '#FF6B9D',
            }}
          >
            {t.rainbowPen}
          </Button>
          <Button
            size="small"
            variant={tool === 'eraser' ? 'contained' : 'outlined'}
            startIcon={<FontAwesomeIcon icon={faEraser} />}
            onClick={() => setTool('eraser')}
          >
            {t.eraser}
          </Button>

          <Box sx={{ width: 130, ml: { sm: 1 }, display: 'flex', alignItems: 'center', gap: 1 }}>
            <FontAwesomeIcon icon={faPen} style={{ fontSize: 13, color: '#5C6478' }} />
            <Slider
              size="small"
              min={3}
              max={24}
              value={brushSize}
              onChange={(_, v) => setBrushSize(v)}
            />
          </Box>
        </Box>

        {/* Stickers & Coloring Outlines */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2.5, alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, flexWrap: 'wrap' }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
              {t.stampsLabel}:
            </Typography>
            {STAMPS.map((st) => (
              <Chip
                key={st}
                label={st}
                clickable
                onClick={() => {
                  setActiveStamp(st);
                  setTool('stamp');
                }}
                sx={{
                  fontSize: '1.1rem',
                  backgroundColor: tool === 'stamp' && activeStamp === st ? '#FFE5EC' : '#F8F9FA',
                  border: tool === 'stamp' && activeStamp === st ? '2px solid #FF6B9D' : 'none',
                }}
              />
            ))}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, flexWrap: 'wrap' }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
              {t.templatesLabel}:
            </Typography>
            {TEMPLATES.map((tpl) => (
              <Chip
                key={tpl.id}
                label={`${tpl.emoji} ${tpl.label[language] || tpl.label.en}`}
                clickable
                onClick={() => {
                  setTemplate(tpl.id);
                  setTool(tpl.id === 'blank' ? 'pen' : 'fill');
                  resetCanvas(tpl.id);
                }}
                sx={{
                  backgroundColor: template === tpl.id ? '#E0F7FA' : '#F8F9FA',
                  border: template === tpl.id ? '2px solid #4ECDC4' : 'none',
                  fontWeight: 700,
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Side-by-side: Reference Image Guide + Uncolored Drawing Canvas */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2.5,
            alignItems: 'stretch',
          }}
        >
          {/* Left: Colored Reference Guide */}
          <Box
            sx={{
              flex: { xs: '1 1 auto', md: '0 0 280px' },
              background: 'linear-gradient(135deg, #FFFDF7 0%, #FFF5F8 100%)',
              borderRadius: '22px',
              p: 2,
              border: '2px solid #FFE5EC',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
            }}
          >
            <Chip
              icon={<FontAwesomeIcon icon={faEye} style={{ color: '#E0487B', marginLeft: 10 }} />}
              label={t.refTitle}
              size="small"
              sx={{ mb: 1, backgroundColor: '#FFE5EC', color: '#E0487B', fontWeight: 700 }}
            />
            {refGuide ? (
              <>
                <Typography variant="caption" sx={{ color: '#5C6478', fontWeight: 700, mb: 1 }}>
                  {t.refSubtitle}
                </Typography>
                <Box
                  sx={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '18px',
                    p: 1,
                    width: '100%',
                    border: '2px dashed #FFD166',
                    mb: 1.5,
                  }}
                >
                  <ReferenceIllustration templateId={template} />
                </Box>
                <Typography variant="caption" sx={{ color: '#5C6478', fontWeight: 700, mb: 1 }}>
                  {t.refTapTip}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 0.8 }}>
                  {refGuide.tips.map((tip, i) => {
                    const partLabel = tip.part[language] || tip.part.en;
                    const colorName = tip[language] || tip.name;
                    return (
                      <Chip
                        key={i}
                        clickable
                        onClick={() => selectColor(tip)}
                        label={`${partLabel}: ${colorName}`}
                        size="small"
                        sx={{
                          backgroundColor: tip.hex,
                          color: tip.hex === '#FFD166' ? '#2D3142' : '#FFFFFF',
                          fontWeight: 700,
                          border: color === tip.hex && (tool === 'pen' || tool === 'fill') ? '2px solid #2D3142' : 'none',
                        }}
                      />
                    );
                  })}
                </Box>
              </>
            ) : (
              <Typography variant="body2" sx={{ color: '#5C6478', fontWeight: 700, py: 4 }}>
                {t.refFreeDraw}
              </Typography>
            )}
          </Box>

          {/* Right: Uncolored Interactive Canvas */}
          <Box
            sx={{
              flex: '1 1 auto',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '3px solid #E2E8F0',
              backgroundColor: '#FFFFFF',
              touchAction: 'none',
            }}
          >
            <canvas
              ref={canvasRef}
              width={820}
              height={460}
              style={{ width: '100%', height: 'auto', display: 'block', cursor: tool === 'fill' ? 'pointer' : 'crosshair' }}
              onMouseDown={startDraw}
              onMouseMove={draw}
              onMouseUp={endDraw}
              onMouseLeave={endDraw}
              onTouchStart={startDraw}
              onTouchMove={draw}
              onTouchEnd={endDraw}
            />
          </Box>
        </Box>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1.5, mt: 2 }}>
          <Box sx={{ display: 'flex', gap: 1.2, flexWrap: 'wrap' }}>
            <Button variant="outlined" startIcon={<FontAwesomeIcon icon={faRotateLeft} />} onClick={handleUndo}>
              {t.undo}
            </Button>
            <Button variant="outlined" color="error" startIcon={<FontAwesomeIcon icon={faTrash} />} onClick={() => resetCanvas(template)}>
              {t.clear}
            </Button>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.2, flexWrap: 'wrap' }}>
            <Button variant="outlined" color="secondary" startIcon={<FontAwesomeIcon icon={faDownload} />} onClick={handleDownload}>
              {t.download}
            </Button>
            <Button
              variant="contained"
              startIcon={<FontAwesomeIcon icon={faStar} />}
              onClick={handleCelebrate}
              sx={{ background: 'linear-gradient(135deg, #FF6B9D 0%, #FFB703 100%)', color: '#FFF' }}
            >
              {t.celebrate}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
