import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMockFail = os.postMockFail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMockMirrorBody = os.postMockMirrorBody.handler(async ({ input }) => { throw new Error('Not implemented') })
