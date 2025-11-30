import { describe, it, expect } from 'vitest';
import { effectRunCommand } from './effect-run-command.js';

describe('effectRunCommand', () => {
  it('should work', () => {
    expect(effectRunCommand()).toEqual('effect-run-command');
  });
});
