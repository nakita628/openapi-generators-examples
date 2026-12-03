import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteRule = os.getActionDeleteRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteRule = os.postActionDeleteRule.handler(async ({ input }) => { throw new Error('Not implemented') })
