import { expect, it , describe} from 'vitest'
import { formateMoney } from './money'

describe('format money',()=>{
    it('format 1999 cents as 19.99' , ()=>{
    expect(formateMoney(1999)).toBe('19.99');
})

it('display 2 decimals', ()=>{
    expect(formateMoney(1090)).toBe('10.90')
    expect(formateMoney(100)).toBe('1.00')
})
})

