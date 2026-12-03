import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCuratedPodcasts = os.getCuratedPodcasts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCuratedPodcastsId = os.getCuratedPodcastsId.handler(async ({ input }) => { throw new Error('Not implemented') })
