import { initTRPC } from '@trpc/server'
import { segmentwriterV1SegmentWriterServiceRouter } from './segmentwriter-v1-segment-writer-service'

const t = initTRPC.create()

export const appRouter = t.router({
  segmentwriterV1SegmentWriterService: segmentwriterV1SegmentWriterServiceRouter,
})
