import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResponseHeaders = os.getResponseHeaders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResponseHeaders = os.postResponseHeaders.handler(async ({ input }) => { throw new Error('Not implemented') })
