import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRarities = os.getRarities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRaritiesRarity = os.getRaritiesRarity.handler(async ({ input }) => { throw new Error('Not implemented') })
