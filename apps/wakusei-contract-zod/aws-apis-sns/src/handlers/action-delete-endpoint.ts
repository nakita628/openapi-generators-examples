import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteEndpoint = os.getActionDeleteEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteEndpoint = os.postActionDeleteEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
