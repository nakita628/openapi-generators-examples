import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRequestBody = os.postRequestBody.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRequestBody = os.putRequestBody.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRequestBody = os.patchRequestBody.handler(async ({ input }) => { throw new Error('Not implemented') })
