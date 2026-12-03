import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPairSimJaccardId1Id2 = os.getPairSimJaccardId1Id2.handler(async ({ input }) => { throw new Error('Not implemented') })
