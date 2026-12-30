import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { KeyRound, CheckCircle2, XCircle, Sparkles, ArrowLeft, Upload } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SoundFX } from '../../utils/sound';
import { isOptionValidForQuestion, parseUploadedFile } from '../../utils/universalParser';

// Helper function to extract exact text of correct answer
function getCorrectAnswerText(q) {
  if (!q) return 'DAP AN';

  // If explicit answer / answerText field
  if (q.answerText) return String(q.answerText).trim();
  if (q.answer) return String(q.answer).trim();

  // Handle multiple-choice options & correct key
  if (Array.isArray(q.options) && q.options.length > 0) {
    let targetIdx = -1;
    if (typeof q.correct === 'number') {
      targetIdx = q.correct;
    } else if (typeof q.correct === 'string') {
      const trimmed = q.correct.trim().toUpperCase();
      if (['A', 'B', 'C', 'D', 'E', 'F'].includes(trimmed)) {
        targetIdx = trimmed.charCodeAt(0) - 65; // A -> 0, B -> 1 ...
      } else if (!isNaN(parseInt(trimmed))) {
        targetIdx = parseInt(trimmed);
      }
    }

    if (targetIdx >= 0 && targetIdx < q.options.length) {
      const rawText = String(q.options[targetIdx]).trim();
      // Remove trailing unit code in parentheses if present e.g. "Ampe (A)" -> "Ampe", "Vôn (V)" -> "Vôn"
      const cleaned = rawText.replace(/\s*\([A-Z0-9\s\+\-]+\)$/i, '').trim();
      return cleaned || rawText;
    }

    // If q.correct is directly text (e.g. "Đông Nam Á")
    if (typeof q.correct === 'string' && q.correct.length > 1 && !['A','B','C','D'].includes(q.correct.trim().toUpperCase())) {
      return q.correct.trim();
    }
  }

  return String(q.options?.[0] || 'DAP AN').trim();
}

const DEFAULT_CROSSWORD_QUESTIONS = [
  { question: 'Thủ đô của Việt Nam?', options: ['Hà Nội', 'Huế', 'Đà Nẵng'], correct: 'A' },
  { question: 'Thành phố lớn nhất nước ta?', options: ['Hồ Chí Minh', 'Hải Phòng', 'Cần Thơ'], correct: 'A' }
];

export function CrosswordGame({ questions: propQuestions = [], teams = [], onAddPoints, activeTeamIndex = 0, setActiveTeamIndex, onClose }) {
  const [solvedRows, setSolvedRows] = useState([]);
  const [activeRowIndex, setActiveRowIndex] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answerState, setAnswerState] = useState(null);
  const [customQuestions, setCustomQuestions] = useState(null);

  const safeQuestions = (Array.isArray(customQuestions) && customQuestions.length > 0)
    ? customQuestions
    : ((Array.isArray(propQuestions) && propQuestions.length > 0) ? propQuestions : DEFAULT_CROSSWORD_QUESTIONS);

  // File Upload Handler
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = await parseUploadedFile(file);
      if (parsed && parsed.length > 0) {
        setCustomQuestions(parsed);
        setSolvedRows([]);
        setActiveRowIndex(null);
        alert(`Đã nhập thành công ${parsed.length} câu hỏi vào Ô Chữ!`);
        SoundFX.correct();
      }
    } catch (err) {
      alert(err.message || 'Lỗi khi tải tệp câu hỏi');
      SoundFX.wrong();
    }
  };
  const [timeLeft, setTimeLeft] = useState(20);

  useEffect(() => {
    if (activeRowIndex === null || answerState) return;
    setTimeLeft(20);
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setAnswerState('timeout');
          setSelectedOption('TIMEOUT');
          try { SoundFX.wrong(); } catch(e) {}
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activeRowIndex, answerState]);

  const rows = safeQuestions.slice(0, 8).map((q, idx) => {
    const rawAnswer = getCorrectAnswerText(q);
    const fullText = rawAnswer.toUpperCase();
    let hCol = 0;
    if (typeof q.highlightCol === 'number') {
      hCol = Math.max(0, Math.min(q.highlightCol, fullText.length - 1));
    } else if (typeof q.secretCharIndex === 'number') {
      hCol = Math.max(0, Math.min(q.secretCharIndex, fullText.length - 1));
    } else {
      hCol = Math.min(2, Math.max(0, fullText.length - 1));
      if (fullText[hCol] === ' ' && fullText.length > 1) hCol = 0;
    }

    return {
      id: idx,
      clue: q.question || `Câu hỏi hàng ngang #${idx + 1}`,
      answerText: fullText,
      highlightCol: hCol,
      questionObj: q
    };
  });

  // Extract unlocked key letters from solved rows
  const unlockedKeyLetters = solvedRows.map(rIdx => {
    const row = rows[rIdx];
    if (!row || !row.answerText) return null;
    const char = row.answerText[row.highlightCol] || row.answerText.charAt(0) || '?';
    return { rIdx, char };
  }).filter(item => item && item.char !== ' ');

  // Deterministically shuffle unlocked letters so they appear in random order (lộn xộn) for students to guess
  const shuffledUnlockedLetters = [...unlockedKeyLetters].sort((a, b) => {
    const hashA = (a.rIdx * 7 + a.char.charCodeAt(0)) % 13;
    const hashB = (b.rIdx * 7 + b.char.charCodeAt(0)) % 13;
    return hashA - hashB;
  });

  const handleRowClick = (idx) => {
    if (solvedRows.includes(idx) || answerState) return;
    setActiveRowIndex(idx);
    setSelectedOption(null);
    setAnswerState(null);
    try { SoundFX.click(); } catch(e) {}
  };

  const handleAnswerOption = (optLabel) => {
    if (answerState || activeRowIndex === null) return;
    setSelectedOption(optLabel);

    const currentQ = rows[activeRowIndex].questionObj;
    if (String(optLabel).toUpperCase() === String(currentQ.correct || 'A').toUpperCase()) {
      setAnswerState('correct');
      try { SoundFX.correct(); } catch(e) {}
      try { confetti({ particleCount: 70, spread: 60 }); } catch(e) {}
      if (onAddPoints) onAddPoints(activeTeamIndex, 100);
      setSolvedRows(prev => [...prev, activeRowIndex]);
    } else {
      setAnswerState('wrong');
      try { SoundFX.wrong(); } catch(e) {}
    }
  };

  const handleCloseModal = () => {
    setActiveRowIndex(null);
    setSelectedOption(null);
    setAnswerState(null);
    if (setActiveTeamIndex && teams && teams.length > 1) {
      setActiveTeamIndex(prev => (prev + 1) % teams.length);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px', padding: '8px 16px 24px 16px', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {onClose && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={onClose}
              style={{ background: 'rgba(255,255,255,0.14)', color: '#f8fafc', border: '1px solid rgba(255,255,255,0.28)' }}
            >
              <ArrowLeft size={16} /> Quay lại
            </button>
          )}
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#f8fafc', margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.4)' }}>
              🧩 Ô Chữ Bí Mật - Giải Mã Từ Khóa
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#cbd5e1', margin: '3px 0 0 0', fontWeight: 600 }}>
              Mỗi câu hỏi có đúng số lượng ô tương ứng với từng chữ cái trong đáp án.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <label className="btn btn-secondary btn-sm" style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1.5px solid #10b981', color: '#a7f3d0', cursor: 'pointer', fontWeight: 800 }}>
            <Upload size={14} /> Nhập File Câu Hỏi
            <input type="file" accept=".xlsx,.xls,.docx,.doc,.txt" onChange={handleFileUpload} style={{ display: 'none' }} />
          </label>

          <div style={{
            fontSize: '0.88rem',
            padding: '7px 14px',
            borderRadius: '999px',
            fontWeight: 900,
            background: 'rgba(245, 158, 11, 0.2)',
            border: '1.5px solid #f59e0b',
            color: '#fde047',
            whiteSpace: 'nowrap'
          }}>
            🔑 ĐÃ GIẢI: {solvedRows.length} / {rows.length} Ô
          </div>
        </div>
      </div>

      {/* Crossword Grid — High Contrast Dark Board */}
      <div style={{
        padding: '22px 24px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        borderRadius: '22px',
        background: 'rgba(15, 23, 42, 0.92)',
        border: '1.5px solid rgba(148, 163, 184, 0.28)',
        boxShadow: '0 14px 40px rgba(0, 0, 0, 0.45)'
      }}>
        {rows.map((row, rIdx) => {
          const isSolved = solvedRows.includes(rIdx);
          const letters = (row.answerText || 'CAUHOI').split('');

          return (
            <div
              key={rIdx}
              onClick={() => handleRowClick(rIdx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: '14px',
                background: isSolved ? 'rgba(16, 185, 129, 0.16)' : 'rgba(30, 41, 59, 0.85)',
                border: isSolved ? '1.5px solid #10b981' : '1.5px solid rgba(148, 163, 184, 0.28)',
                cursor: isSolved ? 'default' : 'pointer',
                transition: 'background-color 0.18s ease, border-color 0.18s ease'
              }}
            >
              {/* Row Index Badge */}
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: isSolved ? '#10b981' : '#334155',
                border: isSolved ? '1.5px solid #6ee7b7' : '1.5px solid #64748b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '0.98rem',
                color: '#ffffff',
                flexShrink: 0
              }}>
                {rIdx + 1}
              </div>

              {/* Letter Boxes (Matching exact answer length) */}
              <div style={{ display: 'flex', gap: '6px', flex: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                {letters.map((char, cIdx) => {
                  if (char === ' ') {
                    return (
                      <div
                        key={cIdx}
                        style={{
                          width: '14px',
                          height: '40px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      />
                    );
                  }

                  const isHighlight = cIdx === row.highlightCol;
                  return (
                    <div
                      key={cIdx}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '9px',
                        background: isSolved
                          ? (isHighlight ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' : 'linear-gradient(135deg, #059669 0%, #10b981 100%)')
                          : (isHighlight ? 'rgba(245, 158, 11, 0.28)' : 'rgba(51, 65, 85, 0.92)'),
                        border: isHighlight
                          ? '2px solid #fbbf24'
                          : (isSolved ? '1.5px solid #6ee7b7' : '1.5px solid #64748b'),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: '1.18rem',
                        color: isSolved ? '#ffffff' : (isHighlight ? '#fde047' : '#e2e8f0'),
                        textShadow: isSolved ? '0 2px 4px rgba(0,0,0,0.4)' : 'none',
                        boxShadow: isSolved
                          ? (isHighlight ? '0 4px 12px rgba(245, 158, 11, 0.4)' : '0 4px 12px rgba(16, 185, 129, 0.3)')
                          : 'none'
                      }}
                    >
                      {isSolved ? char : '?'}
                    </div>
                  );
                })}
              </div>

              <span style={{
                fontSize: '0.84rem',
                color: isSolved ? '#6ee7b7' : '#e2e8f0',
                fontWeight: 800,
                flexShrink: 0,
                whiteSpace: 'nowrap',
                background: isSolved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(14, 165, 233, 0.2)',
                border: isSolved ? '1px solid rgba(110, 231, 183, 0.5)' : '1px solid rgba(56, 189, 248, 0.45)',
                padding: '6px 12px',
                borderRadius: '10px'
              }}>
                {isSolved ? '✓ ĐÃ GIẢI' : 'Bấm giải ô này →'}
              </span>
            </div>
          );
        })}
      </div>

      {/* SHUFFLED KEY LETTERS TRAY (KHAY CHỮ CÁI CHÌA KHÓA XÁO TRỘN) */}
      <div style={{
        width: '100%',
        padding: '20px 24px',
        borderRadius: '22px',
        background: 'linear-gradient(135deg, rgba(120, 53, 15, 0.48) 0%, rgba(15, 23, 42, 0.94) 100%)',
        border: '2px solid rgba(251, 191, 36, 0.55)',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#fde047', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              🔑 KHAY CHỮ CÁI CHÌA KHÓA BÍ MẬT (ĐÃ XÁO TRỘN)
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#e2e8f0', margin: '4px 0 0 0', fontWeight: 600 }}>
              Mỗi hàng ngang giải đúng sẽ tự động gửi 1 chữ cái chìa khóa vào khay bên dưới theo thứ tự ngẫu nhiên để học sinh đoán từ khóa!
            </p>
          </div>

          <span style={{
            background: '#f59e0b',
            color: '#0f172a',
            fontWeight: 900,
            padding: '6px 14px',
            borderRadius: '999px',
            fontSize: '0.84rem',
            whiteSpace: 'nowrap'
          }}>
            {unlockedKeyLetters.length} / {rows.length} Ô CHÌA KHÓA
          </span>
        </div>

        {/* Shuffled Unlocked Key Tiles */}
        <div style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '72px',
          padding: '16px',
          background: 'rgba(15, 23, 42, 0.78)',
          borderRadius: '16px',
          border: '1.5px dashed rgba(251, 191, 36, 0.55)'
        }}>
          {rows.map((row, rIdx) => {
            const isUnlocked = solvedRows.includes(rIdx);
            const itemObj = isUnlocked ? shuffledUnlockedLetters.find(item => item.rIdx === rIdx) : null;

            return (
              <div
                key={rIdx}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: isUnlocked ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' : 'rgba(51, 65, 85, 0.85)',
                  border: isUnlocked ? '2px solid #fef08a' : '1.5px dashed #94a3b8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.35rem',
                  color: isUnlocked ? '#ffffff' : '#cbd5e1',
                  boxShadow: isUnlocked ? '0 0 16px rgba(245, 158, 11, 0.55)' : 'none',
                  transition: 'transform 0.3s ease, background-color 0.3s ease',
                  transform: isUnlocked ? 'scale(1.06)' : 'scale(1)'
                }}
              >
                {isUnlocked && itemObj ? itemObj.char : '?'}
              </div>
            );
          })}
        </div>
      </div>

      {/* Row Question Modal (PORTALED TO DOCUMENT.BODY) */}
      {activeRowIndex !== null && ReactDOM.createPortal(
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100vw',
          height: '100vh',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          border: '8px solid #f59e0b',
          zIndex: 9999999,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '36px 48px',
          boxSizing: 'border-box',
          overflowY: 'auto'
        }}>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{
                background: 'rgba(245, 158, 11, 0.2)',
                border: '1.5px solid #f59e0b',
                color: '#fde047',
                fontWeight: 900,
                padding: '7px 14px',
                borderRadius: '999px',
                fontSize: '0.88rem'
              }}>
                🧩 HÀNG NGANG SỐ #{activeRowIndex + 1} ({rows[activeRowIndex].answerText.replace(/\s+/g, '').length} CHỮ CÁI)
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{
                  background: timeLeft <= 5 ? 'rgba(239, 68, 68, 0.25)' : 'rgba(14, 165, 233, 0.2)',
                  border: `1.5px solid ${timeLeft <= 5 ? '#ef4444' : '#38bdf8'}`,
                  color: timeLeft <= 5 ? '#fca5a5' : '#bae6fd',
                  fontWeight: 900,
                  padding: '7px 14px',
                  borderRadius: '999px',
                  fontSize: '0.9rem'
                }}>
                  ⏱️ {timeLeft}s
                </span>
                <button
                  onClick={handleCloseModal}
                  style={{
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.28)',
                    color: '#f8fafc',
                    padding: '7px 14px',
                    borderRadius: '10px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  ✕ Đóng
                </button>
              </div>
            </div>

            <h3 style={{ fontSize: '2.3rem', fontWeight: 900, color: '#fff', marginBottom: '24px', lineHeight: 1.4, textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
              {rows[activeRowIndex].questionObj.question}
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
              {['A', 'B', 'C', 'D'].map((optLabel, idx) => {
                if (!isOptionValidForQuestion(rows[activeRowIndex].questionObj?.options, idx)) return null;
                const optText = rows[activeRowIndex].questionObj.options?.[idx];
                const isSelected = selectedOption === optLabel;
                const isCorrect = String(rows[activeRowIndex].questionObj.correct || 'A').toUpperCase() === optLabel;

                let bg = 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)';
                let border = '2px solid #334155';
                let textColor = '#ffffff';
                let badgeBg = '#2563eb';

                if (answerState) {
                  if (isCorrect) {
                    bg = 'linear-gradient(135deg, #059669 0%, #10b981 100%)';
                    border = '2px solid #6ee7b7';
                    badgeBg = '#047857';
                  } else if (isSelected && !isCorrect) {
                    bg = 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)';
                    border = '2px solid #fca5a5';
                    badgeBg = '#991b1b';
                  }
                }

                return (
                  <button
                    key={optLabel}
                    onClick={() => handleAnswerOption(optLabel)}
                    disabled={!!answerState}
                    style={{
                      padding: '16px 20px',
                      borderRadius: '16px',
                      background: bg,
                      border: border,
                      color: textColor,
                      textAlign: 'left',
                      fontSize: '1rem',
                      fontWeight: 900,
                      cursor: answerState ? 'default' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <span style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '10px',
                      background: badgeBg,
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: '1rem',
                      flexShrink: 0
                    }}>
                      {optLabel}
                    </span>
                    <span style={{ flex: 1, color: textColor, fontWeight: 900 }}>{optText}</span>
                  </button>
                );
              })}
            </div>

            {answerState && (
              <div style={{ padding: '16px 20px', borderRadius: '14px', background: answerState === 'correct' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)', border: `1.5px solid ${answerState === 'correct' ? '#10b981' : '#ef4444'}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ fontWeight: 800, fontSize: '1.05rem', color: answerState === 'correct' ? '#6ee7b7' : '#fca5a5' }}>
                  {answerState === 'correct'
                    ? `🎉 ĐÚNG RỒI! GIẢI THÀNH CÔNG Ô HÀNG NGANG SỐ #${activeRowIndex + 1}: "${rows[activeRowIndex].answerText}"`
                    : (answerState === 'timeout'
                        ? `⏰ HẾT GIỜ! Đáp án đúng là: "${rows[activeRowIndex].answerText}"`
                        : `❌ CHƯA ĐÚNG! Đáp án đúng là: "${rows[activeRowIndex].answerText}"`)}
                </div>
                <button className="btn btn-primary" onClick={handleCloseModal}>
                  Đóng Hàng Ngang
                </button>
              </div>
            )}
        </div>,
        document.body
      )}

    </div>
  );
}
