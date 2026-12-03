import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSegmentwriterV1SegmentWriterServicePush =
  os.postSegmentwriterV1SegmentWriterServicePush.handler(async ({ input }) => { throw new Error('Not implemented') })
