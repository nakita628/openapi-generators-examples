import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateRule = os.getActionCreateRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateRule = os.postActionCreateRule.handler(async ({ input }) => { throw new Error('Not implemented') })
