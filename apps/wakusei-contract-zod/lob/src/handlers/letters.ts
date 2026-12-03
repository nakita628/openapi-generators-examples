import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLettersLtrId = os.getLettersLtrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLettersLtrId = os.deleteLettersLtrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLetters = os.getLetters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLetters = os.postLetters.handler(async ({ input }) => { throw new Error('Not implemented') })
