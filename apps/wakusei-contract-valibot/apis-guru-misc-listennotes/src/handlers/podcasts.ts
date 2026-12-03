import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPodcasts = os.postPodcasts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPodcastsSubmit = os.postPodcastsSubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPodcastsId = os.getPodcastsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePodcastsId = os.deletePodcastsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPodcastsIdAudience = os.getPodcastsIdAudience.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPodcastsIdRecommendations = os.getPodcastsIdRecommendations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
