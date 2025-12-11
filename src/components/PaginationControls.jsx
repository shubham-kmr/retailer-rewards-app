import PropTypes from 'prop-types';
import styled from 'styled-components';

const Pagination = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 15px;
  background-color: #f7fafc;
  gap: 10px;
  border-top: 1px solid #e2e8f0;
`;

const Button = styled.button`
  padding: 6px 14px;
  border: 1px solid #cbd5e0;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  color: #4a5568;

  &:hover:not(:disabled) {
    background-color: #edf2f7;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

/**
 * Renders pagination controls for a data set.
 */
const PaginationControls = ({ currentPage, maxPage, setPage }) => {
  return (
    <Pagination>
      <Button disabled={currentPage === 1} onClick={() => setPage(p => p - 1)}>
        Previous
      </Button>
      <span style={{ alignSelf: 'center', fontSize: '0.9rem', color: '#718096' }}>
        Page {currentPage} of {maxPage}
      </span>
      <Button disabled={currentPage === maxPage} onClick={() => setPage(p => p + 1)}>
        Next
      </Button>
    </Pagination>
  );
};

PaginationControls.propTypes = {
    currentPage: PropTypes.number.isRequired,
    maxPage: PropTypes.number.isRequired,
    setPage: PropTypes.func.isRequired,
};

export default PaginationControls;