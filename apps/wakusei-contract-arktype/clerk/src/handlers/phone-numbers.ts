import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPhoneNumbers = os.postPhoneNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumbersPhoneNumberId = os.getPhoneNumbersPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePhoneNumbersPhoneNumberId = os.deletePhoneNumbersPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPhoneNumbersPhoneNumberId = os.patchPhoneNumbersPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPhoneNumbersPhoneNumberIdPrepareVerification =
  os.postPhoneNumbersPhoneNumberIdPrepareVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumbersPhoneNumberIdAttemptVerification =
  os.postPhoneNumbersPhoneNumberIdAttemptVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
