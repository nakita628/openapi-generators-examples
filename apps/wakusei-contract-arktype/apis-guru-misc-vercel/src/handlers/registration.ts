import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRegistration = os.postRegistration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationVerify = os.getRegistrationVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
