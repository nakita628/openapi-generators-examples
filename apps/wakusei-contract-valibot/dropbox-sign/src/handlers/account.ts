import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAccountCreate = os.postAccountCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccount = os.getAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccount = os.putAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountSettings = os.getAccountSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountSettings = os.postAccountSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountVerify = os.postAccountVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
