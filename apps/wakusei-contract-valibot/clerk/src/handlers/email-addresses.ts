import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEmailAddresses = os.postEmailAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailAddressesEmailAddressId = os.getEmailAddressesEmailAddressId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEmailAddressesEmailAddressId = os.deleteEmailAddressesEmailAddressId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEmailAddressesEmailAddressId = os.patchEmailAddressesEmailAddressId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEmailAddressesEmailAddressIdPrepareVerification =
  os.postEmailAddressesEmailAddressIdPrepareVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailAddressesEmailAddressIdAttemptVerification =
  os.postEmailAddressesEmailAddressIdAttemptVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
