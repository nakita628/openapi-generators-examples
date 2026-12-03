import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeTimeZone = os.getUsersMeTimeZone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserId = os.putUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdCustomFields = os.getUsersUserIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUsersUserIdCustomFields = os.putUsersUserIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdCustomFieldsCustomFieldKey =
  os.getUsersUserIdCustomFieldsCustomFieldKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserIdCustomFieldsCustomFieldKey =
  os.putUsersUserIdCustomFieldsCustomFieldKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserIdPassword = os.putUsersUserIdPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
