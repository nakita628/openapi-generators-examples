import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPasswordForgotten = os.getPasswordForgotten.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPasswordForgotten = os.postPasswordForgotten.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPasswordForgottenKey = os.getPasswordForgottenKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPasswordForgottenKey = os.postPasswordForgottenKey.handler(async ({ input }) => { throw new Error('Not implemented') })
