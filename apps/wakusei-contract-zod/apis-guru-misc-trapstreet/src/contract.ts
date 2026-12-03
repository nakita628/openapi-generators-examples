import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getAddress: oc
    .route({ method: 'GET', path: '/{address}' })
    .input(z.object({ address: z.string() }))
    .output(
      z.object({ description: z.string().exactOptional(), trap: z.boolean().exactOptional() }),
    ),
}
