import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putPhoneNumberPhoneNumberIdContactFlow =
  os.putPhoneNumberPhoneNumberIdContactFlow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumberClaim = os.postPhoneNumberClaim.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumberPhoneNumberId = os.getPhoneNumberPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPhoneNumberPhoneNumberId = os.putPhoneNumberPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePhoneNumberPhoneNumberId = os.deletePhoneNumberPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePhoneNumberPhoneNumberIdContactFlowInstanceId =
  os.deletePhoneNumberPhoneNumberIdContactFlowInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumberList = os.postPhoneNumberList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumberSearchAvailable = os.postPhoneNumberSearchAvailable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
