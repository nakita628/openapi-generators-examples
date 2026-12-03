import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyUser = os.getActionModifyUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyUser = os.postActionModifyUser.handler(async ({ input }) => { throw new Error('Not implemented') })
