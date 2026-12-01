import { os } from '@orpc/server'
import { MissionStickerRequestSchema } from '../components'

export const postShopV3Mission = os
  .route({
    method: 'POST',
    path: '/shop/v3/mission',
    tags: ['shop'],
    description: 'Sends a mission sticker.',
    successDescription: 'Returns status code 200 and an empty response body.',
  })
  .input(MissionStickerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
