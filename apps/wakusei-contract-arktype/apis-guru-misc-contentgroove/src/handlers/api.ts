import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1Clips = os.getApiV1Clips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Clips = os.postApiV1Clips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ClipsId = os.getApiV1ClipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1ClipsId = os.putApiV1ClipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1ClipsId = os.deleteApiV1ClipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1DirectUploads = os.getApiV1DirectUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Medias = os.getApiV1Medias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Medias = os.postApiV1Medias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1MediasId = os.getApiV1MediasId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1MediasId = os.putApiV1MediasId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1MediasId = os.deleteApiV1MediasId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WebhookSubscriptions = os.getApiV1WebhookSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1WebhookSubscriptions = os.postApiV1WebhookSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WebhookSubscriptionsId = os.getApiV1WebhookSubscriptionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1WebhookSubscriptionsId = os.deleteApiV1WebhookSubscriptionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
