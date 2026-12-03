import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUntagUser = os.getActionUntagUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUntagUser = os.postActionUntagUser.handler(async ({ input }) => { throw new Error('Not implemented') })
