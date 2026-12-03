import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  get: oc
    .route({ method: 'GET', path: '/', deprecated: true })
    .input(z.object({ test: z.string().meta({ deprecated: true }).exactOptional() })),
}
