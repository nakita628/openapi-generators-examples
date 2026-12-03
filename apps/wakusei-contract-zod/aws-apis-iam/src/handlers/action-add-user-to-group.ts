import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAddUserToGroup = os.getActionAddUserToGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAddUserToGroup = os.postActionAddUserToGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
