import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTagPolicy = os.getActionTagPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionTagPolicy = os.postActionTagPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
