import { os } from '@orpc/server'
import * as z from 'zod'
import { SpotInstanceRequestIdSchema } from '../components'

export const getActionCancelSpotInstanceRequests = os
  .route({
    method: 'GET',
    path: '/#Action=CancelSpotInstanceRequests',
    description:
      '<p>Cancels one or more Spot Instance requests.</p> <important> <p>Canceling a Spot Instance request does not terminate running Spot Instances associated with the request.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      SpotInstanceRequestId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SpotInstanceRequestIdSchema, z.any())),
      ),
      Action: z.literal('CancelSpotInstanceRequests'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelSpotInstanceRequests = os
  .route({
    method: 'POST',
    path: '/#Action=CancelSpotInstanceRequests',
    description:
      '<p>Cancels one or more Spot Instance requests.</p> <important> <p>Canceling a Spot Instance request does not terminate running Spot Instances associated with the request.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CancelSpotInstanceRequests'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
