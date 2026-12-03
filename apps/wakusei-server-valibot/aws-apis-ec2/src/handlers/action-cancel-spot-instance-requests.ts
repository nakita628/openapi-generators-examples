import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      SpotInstanceRequestId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([SpotInstanceRequestIdSchema, v.any()])),
      ),
      Action: v.literal('CancelSpotInstanceRequests'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('CancelSpotInstanceRequests'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
