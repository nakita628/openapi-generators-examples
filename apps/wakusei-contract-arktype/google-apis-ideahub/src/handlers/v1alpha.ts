import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1alphaIdeas = os.getV1alphaIdeas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1alphaName = os.patchV1alphaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alphaParentIdeaActivities = os.postV1alphaParentIdeaActivities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alphaParentIdeas = os.getV1alphaParentIdeas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alphaParentLocales = os.getV1alphaParentLocales.handler(async ({ input }) => { throw new Error('Not implemented') })
