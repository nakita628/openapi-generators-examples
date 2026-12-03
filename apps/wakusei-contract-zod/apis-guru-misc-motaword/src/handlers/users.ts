import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersAvailableVendors = os.postUsersAvailableVendors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersFilter = os.postUsersFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersSendPasswordReminder = os.postUsersSendPasswordReminder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersTags = os.getUsersTags.handler(async ({ input }) => { throw new Error('Not implemented') })
