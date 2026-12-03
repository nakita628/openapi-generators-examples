import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSimilarity = os.postSimilarity.handler(async ({ input }) => { throw new Error('Not implemented') })
