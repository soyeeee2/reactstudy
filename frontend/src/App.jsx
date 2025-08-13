import { useMemo, useState } from "react";
import "./App.css";

/**
 * ✅ 수업 포인트
 * - 배열 렌더링(map)
 * - 상태 업데이트(useState)
 * - 정렬(sort)과 배열 복사([...arr])
 * - 동적 스타일(진행 바 width)
 * - 조건부 렌더링(투표 종료/우승자)
 */

const TOTAL_VOTERS = 10; // 오늘 투표 정원 (원하는 대로 바꿔도 됨)

const initialCandidates = [
  {
    id: 1,
    name: "강아지",
    img: "https://images.unsplash.com/photo-1558788353-f76d92427f16",
    votes: 0,
  },
  {
    id: 2,
    name: "햄스터",
    img: "https://images.unsplash.com/photo-1452721226468-f95fb66ebf83?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGFtc3RlcnxlbnwwfHwwfHx8MA%3D%3D",
    votes: 0,
  },
  {
    id: 3,
    name: "토끼",
    img: "https://images.unsplash.com/photo-1452857297128-d9c29adba80b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFiYml0fGVufDB8fDB8fHww",
    votes: 0,
  },
  // 필요하면 더 추가!
];

export default function App() {
  const [candidates, setCandidates] = useState(initialCandidates);
  const [voteCount, setVoteCount] = useState(0);

  const votingClosed = voteCount >= TOTAL_VOTERS;

  const allHaveVotes = candidates.every(c => c.votes > 0);

  // 실시간 정렬된 순위 (votes 내림차순)
  const sorted = useMemo(() => {
    return [...candidates].sort((a, b) => b.votes - a.votes);
  }, [candidates]);

  // 바 길이를 비율로 주기 위해 최대 득표수 계산
  const maxVotes = useMemo(() => {
    return Math.max(...candidates.map((c) => c.votes), 1);
  }, [candidates]);

  // 우승자(투표 종료 후에만 표시)
  const winner = votingClosed && sorted.length > 0 ? sorted[0] : null;

  const handleVote = (id) => {
    if (votingClosed) return;

    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, votes: c.votes + 1 } : c))
    );
    setVoteCount((v) => v + 1);
  };

  const resetAll = () => {
    setCandidates(initialCandidates.map((c) => ({ ...c, votes: 0 })));
    setVoteCount(0);
  };

  return (
    <div className="wrap">
      <header className="header">
        <h1>투표 시스템 (실시간 순위판)</h1>
        <p className="sub">
          총 투표 정원: <strong>{TOTAL_VOTERS}</strong>명 · 현재{" "}
          <strong>{voteCount}</strong>명 투표 완료
        </p>
        <div className="actions">
          <button onClick={resetAll} className="btn secondary">
            초기화
          </button>
        </div>
      </header>

      {/* 후보 카드 목록 */}
<section className="cards">
  {candidates.map((c) => (
    <article key={c.id} className="card">
      <img src={c.img} alt={c.name} className="thumb" />
      <h3 className="name">{c.name}</h3>
      {/* 현재 득표는 제거 */}
      <button
        className="btn primary"
        onClick={() => handleVote(c.id)}
        disabled={votingClosed}
        title={votingClosed ? "투표가 마감되었습니다" : "이 후보에게 투표하기"}
      >
        {votingClosed ? "마감" : "투표"}
      </button>
    </article>
  ))}
</section>

{/* 실시간 순위판 */}
<section className="board">
  <h2>실시간 순위</h2>
  <ul className="rank-list">
    {sorted.map((c, idx) => {
      const ratio = (c.votes / maxVotes) * 100; // 0~100%
      const allHaveVotes = candidates.every(c => c.votes > 0);

      return (
        <li
          key={c.id}
          className={
            idx === 0
              ? "rank-item gold"
              : idx === 1
              ? "rank-item silver"
              : idx === 2
              ? "rank-item bronze"
              : "rank-item"
          }
        >
          <span className="place">{idx + 1}위</span>

          {/* 마감 전: ??? / 마감 후: 이름+표수 */}
          <span className="label">
            {votingClosed ? (
              <>
                {c.name} <em className="small">({c.votes}표)</em>
              </>
            ) : (
              <>???</>
            )}
          </span>

          <div className="bar">
            {/* 모든 후보가 1표 이상 받았거나 마감했을 때만 바 표시 */}
            {(allHaveVotes || votingClosed) && (
              <div className="fill" style={{ width: `${ratio}%` }} />
            )}
          </div>
        </li>
      );
    })}
  </ul>
</section>



      {/* 우승자 섹션 */}
      {winner && (
        <section className="winner">
          <h2>🎉 우승자 발표!</h2>
          <div className="winner-box">
            <img src={winner.img} alt={winner.name} />
            <div>
              <p className="win-name">{winner.name}</p>
              <p className="win-votes">{winner.votes}표로 1위</p>
            </div>
          </div>
          <p className="tip">“초기화” 버튼으로 새 투표를 시작하세요.</p>
        </section>
      )}

      <footer className="footer">
        <p>
          ✨ 수업 키워드: <code>map</code>, <code>sort</code>, <code>useState</code>, 동적
          스타일링, 조건부 렌더링
        </p>
      </footer>
    </div>
  );
}
