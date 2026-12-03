import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getToken = os.getToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteToken = os.deleteToken.handler(async ({ input }) => { throw new Error('Not implemented') })
