import { useMemo } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { computePoints } from '../helpers/pointLogic';
import { APP_CONSTANTS, TRANSACTION_FIELD_NAMES } from '../constants';

const Card = styled.div`
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  margin-bottom: 40px;
  overflow: hidden;
`;

const Header = styled.div`
  background-color: #2b6cb0;
  color: white;
  padding: 15px 20px;
  font-size: 1.25rem;
  font-weight: bold;
`;

const Content = styled.div`
  padding: 20px;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #edf2f7;
  color: #4a5568;
  font-size: 1rem;

  &:last-child {
    border-bottom: none;
    margin-top: 10px;
    padding-top: 20px;
    border-top: 2px solid #2d3748;
    color: #1a202c;
    font-weight: 700;
    font-size: 1.2rem;
  }
`;

/**
 * Calculates and displays total and monthly reward points summary.
 */
const PointsCard = ({ transactionData }) => {
  
  const stats = useMemo(() => {
    const monthlyPointsMap = {};
    let grandTotal = 0;

    transactionData.forEach(transactionRecord => {
      const date = new Date(transactionRecord.date);
      const monthName = APP_CONSTANTS.MONTH_LABELS[date.getMonth()];
      const points = computePoints(transactionRecord.amount);
      
      if (!monthlyPointsMap[monthName]) monthlyPointsMap[monthName] = 0;
      monthlyPointsMap[monthName] += points;
      grandTotal += points;
    });

    return { monthly: monthlyPointsMap, total: grandTotal };
  }, [transactionData]);

  const monthKeys = Object.keys(stats.monthly);

  return (
    <Card>
      <Header>Rewards Summary</Header>
      <Content>
        {monthKeys.map(month => (
          <Row key={month}>
            <span>{month}</span>
            <span>{stats.monthly[month]} pts</span>
          </Row>
        ))}
        <Row>
          <span>TOTAL REWARDS</span>
          <span>{stats.total} pts</span>
        </Row>
      </Content>
    </Card>
  );
};

PointsCard.propTypes = {
  transactionData: PropTypes.arrayOf(
    PropTypes.shape({
      [TRANSACTION_FIELD_NAMES.amount]: PropTypes.number.isRequired,
      [TRANSACTION_FIELD_NAMES.date]: PropTypes.string.isRequired,
    })
  ).isRequired
};

export default PointsCard;