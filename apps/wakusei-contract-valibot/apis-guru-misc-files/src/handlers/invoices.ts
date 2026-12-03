import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvoices = os.getInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesId = os.getInvoicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
