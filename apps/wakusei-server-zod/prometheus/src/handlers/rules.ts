import { os } from '@orpc/server'
import * as z from 'zod'
import { RulesOutputBodySchema } from '../components'

export const getRules = os
  .route({
    method: 'GET',
    path: '/rules',
    tags: ['rules'],
    summary: 'Get alerting and recording rules',
    successDescription: 'Rules retrieved successfully.',
  })
  .input(
    z.object({
      type: z.string().exactOptional(),
      'rule_name[]': z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      'rule_group[]': z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      'file[]': z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      'match[]': z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude_alerts: z.string().exactOptional(),
      group_limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      group_next_token: z.string().exactOptional(),
    }),
  )
  .output(RulesOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
