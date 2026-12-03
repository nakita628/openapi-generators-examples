import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteUsers = os.deleteUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUpsert = os.postUsersUpsert.handler(async ({ input }) => { throw new Error('Not implemented') })
