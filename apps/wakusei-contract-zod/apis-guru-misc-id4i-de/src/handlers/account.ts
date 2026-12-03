import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAccountPassword = os.postAccountPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountPassword = os.putAccountPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountRegistration = os.postAccountRegistration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountRegistration = os.putAccountRegistration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountVerification = os.postAccountVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
