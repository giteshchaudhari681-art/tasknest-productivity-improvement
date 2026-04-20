import React, { useState, useEffect } from 'react';
import { fetchScore } from '../services/api';
import { Award, TrendingUp } from 'lucide-react';

const ScoreWidget = ({ tasks }) => {
  const [scoreSummary, setScoreSummary] = useState({
    value: 0,
    streak: 0,
    completedTasks: 0,
    importantCompletedTasks: 0,
    breakdown: {
      completedTaskPoints: 0,
      importantTaskBonus: 0,
      consistencyBonus: 0,
    },
  });

  useEffect(() => {
    const getScore = async () => {
      try {
        const data = await fetchScore();
        setScoreSummary(data);
      } catch (err) {
        console.error('Error fetching score:', err);
      }
    };
    getScore();
  }, [tasks]);

  return (
    <div className="score-hero-card">
      <div className="score-hero-left">
        <h2>Your Productivity</h2>
        <div className="score-big">
          {scoreSummary.value}
          <span>pts</span>
        </div>
        <p style={{ marginTop: '1rem', opacity: 0.7 }}>
          {scoreSummary.completedTasks} tasks completed, {scoreSummary.importantCompletedTasks} important wins, {scoreSummary.streak}-day consistency streak.
        </p>
        <div className="score-breakdown">
          <span>{scoreSummary.breakdown.completedTaskPoints} from completed tasks</span>
          <span>{scoreSummary.breakdown.importantTaskBonus} important-task bonus</span>
          <span>{scoreSummary.breakdown.consistencyBonus} consistency bonus</span>
        </div>
      </div>
      <div className="score-hero-right">
        <div className="status-badge" style={{ background: '#4ade80', color: '#064e3b', marginBottom: '1rem' }}>
          <TrendingUp size={16} />
          {scoreSummary.streak > 1 ? `${scoreSummary.streak}-Day Streak` : 'Build Your Streak'}
        </div>
        <div className="logo-icon" style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', color: 'white' }}>
          <Award size={48} />
        </div>
      </div>
    </div>
  );
};

export default ScoreWidget;
