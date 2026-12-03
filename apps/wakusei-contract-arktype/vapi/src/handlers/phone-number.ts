import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPhoneNumber = os.getPhoneNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumber = os.postPhoneNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumberId = os.getPhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePhoneNumberId = os.deletePhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPhoneNumberId = os.patchPhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
