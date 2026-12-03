import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUnbilledChargesUnbilledChargeIdDelete =
  os.postUnbilledChargesUnbilledChargeIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUnbilledChargesInvoiceNowEstimate =
  os.postUnbilledChargesInvoiceNowEstimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUnbilledChargesInvoiceUnbilledCharges =
  os.postUnbilledChargesInvoiceUnbilledCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUnbilledCharges = os.getUnbilledCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUnbilledCharges = os.postUnbilledCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
