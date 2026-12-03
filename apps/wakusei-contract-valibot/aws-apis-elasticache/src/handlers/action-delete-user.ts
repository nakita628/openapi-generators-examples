import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteUser = os.getActionDeleteUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteUser = os.postActionDeleteUser.handler(async ({ input }) => { throw new Error('Not implemented') })
