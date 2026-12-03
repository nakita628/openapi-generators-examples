import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deletePaymentsV1AuthorizationsAuthorizationToken =
  os.deletePaymentsV1AuthorizationsAuthorizationToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsV1AuthorizationsAuthorizationTokenCustomerToken =
  os.postPaymentsV1AuthorizationsAuthorizationTokenCustomerToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsV1AuthorizationsAuthorizationTokenOrder =
  os.postPaymentsV1AuthorizationsAuthorizationTokenOrder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsV1Sessions = os.postPaymentsV1Sessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentsV1SessionsSessionId = os.getPaymentsV1SessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentsV1SessionsSessionId = os.postPaymentsV1SessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
