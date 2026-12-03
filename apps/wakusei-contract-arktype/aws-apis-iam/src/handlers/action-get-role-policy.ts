import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetRolePolicy = os.getActionGetRolePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetRolePolicy = os.postActionGetRolePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
