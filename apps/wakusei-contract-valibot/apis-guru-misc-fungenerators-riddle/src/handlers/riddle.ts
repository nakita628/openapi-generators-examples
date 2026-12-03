import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRiddle = os.getRiddle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRiddle = os.postRiddle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRiddle = os.putRiddle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRiddle = os.deleteRiddle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRiddleRandom = os.getRiddleRandom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRiddleSearch = os.getRiddleSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
