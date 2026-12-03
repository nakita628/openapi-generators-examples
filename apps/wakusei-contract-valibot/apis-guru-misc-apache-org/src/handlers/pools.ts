import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPools = os.getPools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPools = os.postPools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsPoolName = os.getPoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePoolsPoolName = os.deletePoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPoolsPoolName = os.patchPoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
