import { oc } from '@orpc/contract'
import { MissionStickerRequestSchema } from './components'

export const contract = {
  postShopV3Mission: oc
    .route({
      method: 'POST',
      path: '/shop/v3/mission',
      tags: ['shop'],
      description: 'Sends a mission sticker.',
      successDescription: 'Returns status code 200 and an empty response body.',
    })
    .input(MissionStickerRequestSchema),
}
