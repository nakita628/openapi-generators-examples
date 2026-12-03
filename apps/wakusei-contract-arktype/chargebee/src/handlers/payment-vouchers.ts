import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentVouchersPaymentVoucherId = os.getPaymentVouchersPaymentVoucherId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentVouchers = os.postPaymentVouchers.handler(async ({ input }) => { throw new Error('Not implemented') })
