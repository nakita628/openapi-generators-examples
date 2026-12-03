import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVerificationsByPhoneNumberPhoneNumber =
  os.getVerificationsByPhoneNumberPhoneNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerificationsByPhoneNumberPhoneNumberActionsVerify =
  os.postVerificationsByPhoneNumberPhoneNumberActionsVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerificationsCall = os.postVerificationsCall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerificationsFlashcall = os.postVerificationsFlashcall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVerificationsPsd2 = os.postVerificationsPsd2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerificationsSms = os.postVerificationsSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerificationsWhatsapp = os.postVerificationsWhatsapp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVerificationsVerificationId = os.getVerificationsVerificationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
