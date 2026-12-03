import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersMe = os.putUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeCalendarHeatmap = os.getUsersMeCalendarHeatmap.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersMeLicense = os.getUsersMeLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersMeLicense = os.putUsersMeLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersMeLicense = os.deleteUsersMeLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeOnboarding = os.getUsersMeOnboarding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersMeOnboarding = os.putUsersMeOnboarding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersMeOnboarding = os.deleteUsersMeOnboarding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMePreferences = os.getUsersMePreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersMePreferences = os.putUsersMePreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersProfileImage = os.postUsersProfileImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersProfileImage = os.deleteUsersProfileImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersId = os.getUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdProfileImage = os.getUsersIdProfileImage.handler(async ({ input }) => { throw new Error('Not implemented') })
