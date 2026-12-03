import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      window: z.string(),
      aggregate: z.string().exactOptional(),
      step: z.string().exactOptional(),
      accumulate: z.stringbool().exactOptional(),
    }),
  )
  .output(AllocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
