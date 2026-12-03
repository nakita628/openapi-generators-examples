import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNumberOrderPhoneNumbers = os.getNumberOrderPhoneNumbers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNumberOrderPhoneNumbersNumberOrderPhoneNumberId =
  os.getNumberOrderPhoneNumbersNumberOrderPhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchNumberOrderPhoneNumbersNumberOrderPhoneNumberId =
  os.patchNumberOrderPhoneNumbersNumberOrderPhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
