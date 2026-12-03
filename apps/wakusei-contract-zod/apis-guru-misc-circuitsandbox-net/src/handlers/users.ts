import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersLabels = os.getUsersLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersLabels = os.postUsersLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersLabelsLabelId = os.deleteUsersLabelsLabelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersList = os.getUsersList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersPresence = os.getUsersPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersPresence = os.putUsersPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersProfile = os.getUsersProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersProfile = os.putUsersProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersSupportinfo = os.getUsersSupportinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersEmailAddressGetUserByEmail = os.getUsersEmailAddressGetUserByEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersId = os.getUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdPresence = os.getUsersIdPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
