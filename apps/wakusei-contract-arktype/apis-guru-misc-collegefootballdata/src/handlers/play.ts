import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlayStatTypes = os.getPlayStatTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayStats = os.getPlayStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayTypes = os.getPlayTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
