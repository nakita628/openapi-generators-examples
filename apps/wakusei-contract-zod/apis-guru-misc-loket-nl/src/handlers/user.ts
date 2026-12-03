import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUser = os.putUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserFiltersettingsEmployerId = os.getUserFiltersettingsEmployerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUserFiltersettingsEmployerId = os.putUserFiltersettingsEmployerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserPhoto = os.getUserPhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserPhoto = os.postUserPhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserPhoto = os.deleteUserPhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
