import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListPolicyTags = os.getActionListPolicyTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListPolicyTags = os.postActionListPolicyTags.handler(async ({ input }) => { throw new Error('Not implemented') })
