import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateGroup = os.getActionCreateGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateGroup = os.postActionCreateGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
