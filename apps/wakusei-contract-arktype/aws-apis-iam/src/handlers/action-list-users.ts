import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListUsers = os.getActionListUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListUsers = os.postActionListUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
