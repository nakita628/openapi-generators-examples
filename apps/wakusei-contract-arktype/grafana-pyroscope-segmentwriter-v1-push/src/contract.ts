import { oc } from '@orpc/contract'
import { SegmentwriterV1PushRequestSchema, SegmentwriterV1PushResponseSchema } from './components'

export const contract = {
  postSegmentwriterV1SegmentWriterServicePush: oc
    .route({
      method: 'POST',
      path: '/segmentwriter.v1.SegmentWriterService/Push',
      tags: ['segmentwriter.v1.SegmentWriterService'],
      summary: 'Push',
      successDescription: 'Success',
    })
    .input(SegmentwriterV1PushRequestSchema)
    .output(SegmentwriterV1PushResponseSchema),
}
