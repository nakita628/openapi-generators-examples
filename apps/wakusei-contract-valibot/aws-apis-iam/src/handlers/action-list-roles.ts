import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListRoles = os.getActionListRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListRoles = os.postActionListRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
