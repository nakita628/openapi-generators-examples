import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postSubscribe: oc
    .route({
      method: 'POST',
      path: '/subscribe',
      successStatus: 201,
      successDescription: 'Created subscription to webhook',
    })
    .input(z.object({ url: z.url().exactOptional() })),
}
