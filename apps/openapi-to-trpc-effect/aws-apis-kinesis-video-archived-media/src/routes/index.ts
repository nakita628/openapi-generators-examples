import { initTRPC } from '@trpc/server'
import { getClipRouter } from './get-clip'
import { getDASHStreamingSessionURLRouter } from './get-dash-streaming-session-url'
import { getHLSStreamingSessionURLRouter } from './get-hls-streaming-session-url'
import { getImagesRouter } from './get-images'
import { getMediaForFragmentListRouter } from './get-media-for-fragment-list'
import { listFragmentsRouter } from './list-fragments'

const t = initTRPC.create()

export const appRouter = t.router({
  getClip: getClipRouter,
  getDASHStreamingSessionURL: getDASHStreamingSessionURLRouter,
  getHLSStreamingSessionURL: getHLSStreamingSessionURLRouter,
  getImages: getImagesRouter,
  getMediaForFragmentList: getMediaForFragmentListRouter,
  listFragments: listFragmentsRouter,
})
