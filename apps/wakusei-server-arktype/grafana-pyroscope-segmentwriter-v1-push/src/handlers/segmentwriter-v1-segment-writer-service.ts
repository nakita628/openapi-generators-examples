import { os } from '@orpc/server'
import { SegmentwriterV1PushRequestSchema, SegmentwriterV1PushResponseSchema } from '../components'

export const postSegmentwriterV1SegmentWriterServicePush = os
  .route({
    method: 'POST',
    path: '/segmentwriter.v1.SegmentWriterService/Push',
    tags: ['segmentwriter.v1.SegmentWriterService'],
    summary: 'Push',
    successDescription: 'Success',
  })
  .input(SegmentwriterV1PushRequestSchema)
  .output(SegmentwriterV1PushResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
