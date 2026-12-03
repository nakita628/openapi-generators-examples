import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPhoneNumbersPhoneNumberId = os.getPhoneNumbersPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPhoneNumbersPhoneNumberId = os.postPhoneNumbersPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePhoneNumbersPhoneNumberId = os.deletePhoneNumbersPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPhoneNumbers = os.getPhoneNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumbersPhoneNumberIdOperationRestore =
  os.postPhoneNumbersPhoneNumberIdOperationRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
