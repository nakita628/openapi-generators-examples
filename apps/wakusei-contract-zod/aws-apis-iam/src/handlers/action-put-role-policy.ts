import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutRolePolicy = os.getActionPutRolePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutRolePolicy = os.postActionPutRolePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
