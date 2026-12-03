import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListPolicies = os.getActionListPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListPolicies = os.postActionListPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
