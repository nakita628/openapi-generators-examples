import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2Chat = os.postV2Chat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Parse = os.postV2Parse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Embed = os.postV2Embed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2AudioTranscriptions = os.postV2AudioTranscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Batches = os.getV2Batches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Batches = os.postV2Batches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BatchesId = os.getV2BatchesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2BatchesIdCancel = os.postV2BatchesIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Rerank = os.postV2Rerank.handler(async ({ input }) => { throw new Error('Not implemented') })
