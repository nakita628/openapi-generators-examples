import { os } from '@orpc/server'
import * as z from 'zod'
import { DagWarningCollectionSchema } from '../components'

export const getDagWarnings = os
  .route({
    method: 'GET',
    path: '/dagWarnings',
    tags: ['DagWarning'],
    summary: 'List dag warnings',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      dag_id: z.string().exactOptional(),
      warning_type: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
    }),
  )
  .output(DagWarningCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
