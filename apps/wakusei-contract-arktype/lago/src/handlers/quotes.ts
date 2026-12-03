import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuotes = os.getQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesLagoId = os.getQuotesLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesLagoIdVersions = os.getQuotesLagoIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
