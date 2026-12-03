import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotices = os.getNotices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNoticesStats = os.getNoticesStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNoticesMutedChecks = os.getNoticesMutedChecks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNoticesHidden = os.deleteNoticesHidden.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNoticesNoticeIdAcknowledge = os.postNoticesNoticeIdAcknowledge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNoticesNoticeIdMute = os.postNoticesNoticeIdMute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNoticesNoticeIdHidden = os.deleteNoticesNoticeIdHidden.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
