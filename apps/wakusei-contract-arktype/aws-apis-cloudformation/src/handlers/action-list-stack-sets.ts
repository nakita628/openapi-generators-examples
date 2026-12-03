import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListStackSets = os.getActionListStackSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListStackSets = os.postActionListStackSets.handler(async ({ input }) => { throw new Error('Not implemented') })
