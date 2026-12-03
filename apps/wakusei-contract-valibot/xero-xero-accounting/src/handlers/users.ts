import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserID = os.getUsersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
