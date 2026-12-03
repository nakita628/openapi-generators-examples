import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentPolicy = os.getPaymentPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentPolicy = os.postPaymentPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentPolicyGetByPolicyName = os.getPaymentPolicyGetByPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentPolicyPaymentPolicyId = os.getPaymentPolicyPaymentPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPaymentPolicyPaymentPolicyId = os.putPaymentPolicyPaymentPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePaymentPolicyPaymentPolicyId = os.deletePaymentPolicyPaymentPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
