import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMtermvectors = os.getMtermvectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMtermvectors = os.postMtermvectors.handler(async ({ input }) => { throw new Error('Not implemented') })
