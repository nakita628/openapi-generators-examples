import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAccount1Pushuri = os.postAccount1Pushuri.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccount2Verify = os.postAccount2Verify.handler(async ({ input }) => { throw new Error('Not implemented') })
