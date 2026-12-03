import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEinvoices = os.getEinvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEinvoicesEinvoiceId = os.getEinvoicesEinvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
