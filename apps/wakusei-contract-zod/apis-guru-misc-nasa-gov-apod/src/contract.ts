import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getApod: oc
    .route({
      method: 'GET',
      path: '/apod',
      tags: ['request tag'],
      summary: 'Returns images',
      description: 'Returns the picture of the day',
      successDescription: 'successful operation',
    })
    .input(z.object({ date: z.string().exactOptional(), hd: z.stringbool().exactOptional() }))
    .output(z.array(z.any())),
}
