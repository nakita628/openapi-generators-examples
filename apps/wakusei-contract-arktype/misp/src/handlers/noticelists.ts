import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNoticelists = os.getNoticelists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNoticelistsViewNoticelistId = os.getNoticelistsViewNoticelistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNoticelistsToggleEnableNoticelistId =
  os.postNoticelistsToggleEnableNoticelistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNoticelistsUpdate = os.postNoticelistsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
