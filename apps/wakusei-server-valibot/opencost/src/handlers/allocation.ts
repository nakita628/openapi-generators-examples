import { os } from '@orpc/server'
import * as v from 'valibot'
import { AllocationResponseSchema } from '../components'

export const getAllocation = os
  .route({
    method: 'GET',
    path: '/allocation',
    summary: 'query for costs and resources allocated to Kubernetes workloads',
    description:
      "The standard OpenCost API query for costs and resources allocated to Kubernetes workloads.  Note that 'data' is an array of sets (one per 'step').\n",
    successDescription: 'Success',
  })
  .input(
    v.object({
      window: v.string(),
      aggregate: v.optional(v.string()),
      step: v.optional(v.string()),
      accumulate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(AllocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
