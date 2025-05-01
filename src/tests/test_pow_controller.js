import pow_controller from '../controllers/pow_controller.js';
import { expect } from 'chai';

// write mocha tests for the functions in the math-utils directory
describe('endpoint_utils', () => {
  describe('pow', () => {
    it('should raise a number to a power', () => {
      expect(pow_controller(2, 3)).to.equal(8);
    });
  });
});