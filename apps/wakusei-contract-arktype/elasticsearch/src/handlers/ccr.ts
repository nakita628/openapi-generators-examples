import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCcrAutoFollowName = os.getCcrAutoFollowName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCcrAutoFollowName = os.putCcrAutoFollowName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCcrAutoFollowName = os.deleteCcrAutoFollowName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCcrAutoFollow = os.getCcrAutoFollow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCcrAutoFollowNamePause = os.postCcrAutoFollowNamePause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCcrAutoFollowNameResume = os.postCcrAutoFollowNameResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCcrStats = os.getCcrStats.handler(async ({ input }) => { throw new Error('Not implemented') })
