import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      window: type('string'),
      'aggregate?': type('string'),
      'step?': type('string'),
      'accumulate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(AllocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
