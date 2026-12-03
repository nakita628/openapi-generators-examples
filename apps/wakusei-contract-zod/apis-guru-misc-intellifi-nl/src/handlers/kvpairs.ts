import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKvpairs = os.getKvpairs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKvpairs = os.postKvpairs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKvpairsId = os.getKvpairsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKvpairsId = os.putKvpairsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKvpairsId = os.deleteKvpairsId.handler(async ({ input }) => { throw new Error('Not implemented') })
