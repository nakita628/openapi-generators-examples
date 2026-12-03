import { os } from '@orpc/server'
import * as v from 'valibot'
import { AllocationListStubSchema, EvaluationSchema } from '../components'

export const getEvaluationEvalID = os
  .route({ method: 'GET', path: '/evaluation/{evalID}', tags: ['Evaluations'] })
  .input(
    v.object({
      evalID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(EvaluationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvaluationEvalIDAllocations = os
  .route({ method: 'GET', path: '/evaluation/{evalID}/allocations', tags: ['Evaluations'] })
  .input(
    v.object({
      evalID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(v.array(AllocationListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
