import PropTypes from 'prop-types';
import styled from 'styled-components';
import { TRANSACTION_FIELD_NAMES } from '../constants';

const Wrapper = styled.div`
  margin-bottom: 30px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #4a5568;
  font-size: 1rem;
`;

const SelectBox = styled.select`
  width: 100%;
  padding: 12px;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  font-size: 1rem;
  background-color: #fff;
  color: #2d3748;
  
  &:focus {
    outline: none;
    border-color: #3182ce;
    box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.5);
  }
`;

/**
 * Dropdown component to select an active customer.
 */
const UserDropdown = ({ users, activeId, changeHandler }) => {
  // Filter unique users from the full list of transactions
  const distinctUsers = Array.from(new Set(users.map(user => user.customerId)))
    .map(id => users.find(user => user.customerId === id));

  return (
    <Wrapper>
      <Label htmlFor="userSelect">Select Customer:</Label>
      <SelectBox 
        id="userSelect"
        value={activeId || ''} 
        onChange={(e) => changeHandler(Number(e.target.value))}
      >
        <option value="" disabled>-- Choose a customer --</option>
        {distinctUsers.map(customer => (
          <option key={customer.customerId} value={customer.customerId}>
            {customer.name} (ID: {customer.customerId})
          </option>
        ))}
      </SelectBox>
    </Wrapper>
  );
};

UserDropdown.propTypes = {
  // Expanded PropTypes shape using constants
  users: PropTypes.arrayOf(
    PropTypes.shape({
      [TRANSACTION_FIELD_NAMES.customerId]: PropTypes.number.isRequired,
      [TRANSACTION_FIELD_NAMES.name]: PropTypes.string.isRequired,
    })
  ).isRequired,
  activeId: PropTypes.number,
  changeHandler: PropTypes.func.isRequired
};

export default UserDropdown;