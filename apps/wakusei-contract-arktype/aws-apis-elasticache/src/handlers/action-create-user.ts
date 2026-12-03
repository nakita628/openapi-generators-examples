import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateUser = os.getActionCreateUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateUser = os.postActionCreateUser.handler(async ({ input }) => { throw new Error('Not implemented') })
