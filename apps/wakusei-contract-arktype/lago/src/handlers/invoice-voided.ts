import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInvoiceVoided = os.postInvoiceVoided.handler(async ({ input }) => { throw new Error('Not implemented') })
