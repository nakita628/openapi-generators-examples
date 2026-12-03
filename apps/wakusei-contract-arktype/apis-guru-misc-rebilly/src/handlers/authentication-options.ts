import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthenticationOptions = os.getAuthenticationOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthenticationOptions = os.putAuthenticationOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
