import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphComplianceSchema } from '../components'

export const getCompliance = os
  .route({
    method: 'GET',
    path: '/compliance',
    tags: ['compliance.compliance'],
    summary: 'Get compliance',
  })
  .input(
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompliance = os
  .route({
    method: 'PATCH',
    path: '/compliance',
    tags: ['compliance.compliance'],
    summary: 'Update compliance',
  })
  .input(MicrosoftGraphComplianceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
