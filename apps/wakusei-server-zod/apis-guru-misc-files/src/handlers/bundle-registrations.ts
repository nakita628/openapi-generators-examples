import { os } from '@orpc/server'
import * as z from 'zod'
import { BundleRegistrationEntitySchema } from '../components'

export const getBundleRegistrations = os
  .route({
    method: 'GET',
    path: '/bundle_registrations',
    tags: ['bundle_registrations'],
    summary: 'List Bundle Registrations',
    description: 'List Bundle Registrations',
    successDescription: 'A list of BundleRegistrations objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      bundle_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(BundleRegistrationEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
