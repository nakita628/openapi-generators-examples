import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSignin = os.postSignin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSigninSigninId = os.getSigninSigninId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSigninSigninId = os.putSigninSigninId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSigninSigninId = os.deleteSigninSigninId.handler(async ({ input }) => { throw new Error('Not implemented') })
