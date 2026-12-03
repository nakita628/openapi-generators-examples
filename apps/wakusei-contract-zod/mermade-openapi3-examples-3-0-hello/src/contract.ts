import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getHello: oc
    .route({ method: 'GET', path: '/hello' })
    .input(z.object({ name: z.string() }))
    .output(z.string()),
}
