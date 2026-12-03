import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameMarkAccepted = os.postV1beta1NameMarkAccepted.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1NameMarkClaimed = os.postV1beta1NameMarkClaimed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1NameMarkDismissed = os.postV1beta1NameMarkDismissed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1NameMarkFailed = os.postV1beta1NameMarkFailed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1NameMarkSucceeded = os.postV1beta1NameMarkSucceeded.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentInsights = os.getV1beta1ParentInsights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentRecommendations = os.getV1beta1ParentRecommendations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
