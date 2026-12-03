import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthToken = os.postAuthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthToken = os.deleteAuthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
