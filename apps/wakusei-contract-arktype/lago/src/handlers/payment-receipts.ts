import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentReceipts = os.getPaymentReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentReceiptsLagoId = os.getPaymentReceiptsLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
