import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreatePolicy = os.getActionCreatePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreatePolicy = os.postActionCreatePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
