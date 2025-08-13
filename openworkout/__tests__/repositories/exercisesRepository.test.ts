import { exercisesRepository } from '../../src/repositories/exercisesRepository';

describe('exercisesRepository', () => {
  it('exposes CRUD methods', () => {
    expect(typeof exercisesRepository.create).toBe('function');
    expect(typeof exercisesRepository.getById).toBe('function');
    expect(typeof exercisesRepository.search).toBe('function');
    expect(typeof exercisesRepository.update).toBe('function');
    expect(typeof exercisesRepository.remove).toBe('function');
  });
});