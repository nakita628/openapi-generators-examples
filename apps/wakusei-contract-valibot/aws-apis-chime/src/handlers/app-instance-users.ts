import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAppInstanceUsers = os.postAppInstanceUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppInstanceUsersAppInstanceUserArn =
  os.getAppInstanceUsersAppInstanceUserArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAppInstanceUsersAppInstanceUserArn =
  os.putAppInstanceUsersAppInstanceUserArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppInstanceUsersAppInstanceUserArn =
  os.deleteAppInstanceUsersAppInstanceUserArn.handler(async ({ input }) => { throw new Error('Not implemented') })
