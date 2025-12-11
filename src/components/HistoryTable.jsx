import { useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { computePoints } from '../helpers/pointLogic';
import { APP_CONSTANTS, TRANSACTION_FIELD_NAMES } from '../constants';
import PaginationControls from './PaginationControls';

const Wrapper = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background-color: white;
`;

const Thead = styled.thead`
  background-color: #2d3748;
  color: white;
`;

const Th = styled.th`
  padding: 12px 15px;
  text-align: left;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.05em;
`;

const Tr = styled.tr`
  border-bottom: 1px solid #e2e8f0;
  &:hover {
    background-color: #f7fafc;
  }
  &:last-child {
    border-bottom: none;
  }
`;

const Td = styled.td`
  padding: 12px 15px;
  color: #4a5568;
  font-size: 0.95rem;
`;

const PointsBadge = styled.span`
  background-color: #c6f6d5;
  color: #22543d;
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: bold;
  font-size: 0.85rem;
`;

const PAGE_SIZE = APP_CONSTANTS.TRANSACTIONS_PER_PAGE;

/**
 * Displays a paginated list of transactions with reward points earned per transaction.
 */
const HistoryTable = ({ records }) => {
  const [page, setPage] = useState(1);

  const maxPage = Math.ceil(records.length / PAGE_SIZE);
  const currentData = records.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Ensure page state is valid when data shrinks due to filtering
  if (page > maxPage && maxPage > 0) {
      setPage(maxPage);
  }

  return (
    <Wrapper>
      <div style={{ padding: '15px 20px', background: '#fff', borderBottom: '1px solid #eee' }}>
        <h3 style={{ margin: 0, color: '#2d3748' }}>Transaction History</h3>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <Table>
          <Thead>
            <tr>
              <Th>Date</Th>
              <Th>Transaction ID</Th>
              <Th>Amount</Th>
              <Th>Reward</Th>
            </tr>
          </Thead>
          <tbody>
            {currentData.map(transactionRecord => (
              <Tr key={transactionRecord.transactionId}>
                <Td>{transactionRecord.date}</Td>
                <Td>{transactionRecord.transactionId}</Td>
                <Td>${transactionRecord.amount.toFixed(2)}</Td>
                <Td>
                  <PointsBadge>+{computePoints(transactionRecord.amount)}</PointsBadge>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </div>
      
      {maxPage > 1 && (
        <PaginationControls 
            currentPage={page}
            maxPage={maxPage}
            setPage={setPage}
        />
      )}
    </Wrapper>
  );
};

HistoryTable.propTypes = {
  records: PropTypes.arrayOf(
    PropTypes.shape({
      [TRANSACTION_FIELD_NAMES.transactionId]: PropTypes.string.isRequired,
      [TRANSACTION_FIELD_NAMES.date]: PropTypes.string.isRequired,
      [TRANSACTION_FIELD_NAMES.amount]: PropTypes.number.isRequired,
    })
  ).isRequired
};

export default HistoryTable;