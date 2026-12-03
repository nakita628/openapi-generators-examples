import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOpenaiDetails = os.getOpenaiDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOpenaiSearch = os.getOpenaiSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
