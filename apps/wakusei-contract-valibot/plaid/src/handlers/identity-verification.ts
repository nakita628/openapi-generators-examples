import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIdentityVerificationCreate = os.postIdentityVerificationCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIdentityVerificationGet = os.postIdentityVerificationGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIdentityVerificationList = os.postIdentityVerificationList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIdentityVerificationRetry = os.postIdentityVerificationRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIdentityVerificationAutofillCreate =
  os.postIdentityVerificationAutofillCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
