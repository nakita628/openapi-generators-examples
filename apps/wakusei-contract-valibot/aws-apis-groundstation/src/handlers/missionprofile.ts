import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMissionprofile = os.getMissionprofile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMissionprofile = os.postMissionprofile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMissionprofileMissionProfileId = os.getMissionprofileMissionProfileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMissionprofileMissionProfileId = os.putMissionprofileMissionProfileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMissionprofileMissionProfileId = os.deleteMissionprofileMissionProfileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
