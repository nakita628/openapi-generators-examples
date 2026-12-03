import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  get: oc
    .route({ method: 'GET', path: '/', deprecated: true })
    .input(v.object({ test: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))) })),
}
