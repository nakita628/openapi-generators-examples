import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBitsLeaderboard = os.getBitsLeaderboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBitsCheermotes = os.getBitsCheermotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBitsCustomPowerUps = os.getBitsCustomPowerUps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBitsExtensions = os.getBitsExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBitsExtensions = os.putBitsExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
