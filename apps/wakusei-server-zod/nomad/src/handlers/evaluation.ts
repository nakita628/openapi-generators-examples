import { os } from '@orpc/server'
import * as z from 'zod'
import { AllocationListStubSchema, EvaluationSchema } from '../components'

export const getEvaluationEvalID = os
  .route({ method: 'GET', path: '/evaluation/{evalID}', tags: ['Evaluations'] })
  .input(
    z.object({
      evalID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(EvaluationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvaluationEvalIDAllocations = os
  .route({ method: 'GET', path: '/evaluation/{evalID}/allocations', tags: ['Evaluations'] })
  .input(
    z.object({
      evalID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(AllocationListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
