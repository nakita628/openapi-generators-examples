import { os } from '@orpc/server'
import * as z from 'zod'
import { SpotFleetRequestIdSchema } from '../components'

export const getActionCancelSpotFleetRequests = os
  .route({
    method: 'GET',
    path: '/#Action=CancelSpotFleetRequests',
    description:
      '<p>Cancels the specified Spot Fleet requests.</p> <p>After you cancel a Spot Fleet request, the Spot Fleet launches no new instances.</p> <p>You must also specify whether a canceled Spot Fleet request should terminate its instances. If you choose to terminate the instances, the Spot Fleet request enters the <code>cancelled_terminating</code> state. Otherwise, the Spot Fleet request enters the <code>cancelled_running</code> state and the instances continue to run until they are interrupted or you terminate them manually.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      SpotFleetRequestId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SpotFleetRequestIdSchema, z.any())),
      ),
      TerminateInstances: z.stringbool(),
      Action: z.literal('CancelSpotFleetRequests'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelSpotFleetRequests = os
  .route({
    method: 'POST',
    path: '/#Action=CancelSpotFleetRequests',
    description:
      '<p>Cancels the specified Spot Fleet requests.</p> <p>After you cancel a Spot Fleet request, the Spot Fleet launches no new instances.</p> <p>You must also specify whether a canceled Spot Fleet request should terminate its instances. If you choose to terminate the instances, the Spot Fleet request enters the <code>cancelled_terminating</code> state. Otherwise, the Spot Fleet request enters the <code>cancelled_running</code> state and the instances continue to run until they are interrupted or you terminate them manually.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CancelSpotFleetRequests'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
