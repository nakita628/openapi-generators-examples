import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCredits = os.getCredits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreditsId = os.getCreditsId.handler(async ({ input }) => { throw new Error('Not implemented') })
