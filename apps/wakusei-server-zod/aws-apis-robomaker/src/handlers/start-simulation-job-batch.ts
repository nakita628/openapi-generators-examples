import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchTimeoutInSecondsSchema,
  MaxConcurrencySchema,
  SimulationJobRequestSchema,
  StartSimulationJobBatchResponseSchema,
  TagValueSchema,
} from '../components'

export const postStartSimulationJobBatch = os
  .route({
    method: 'POST',
    path: '/startSimulationJobBatch',
    description:
      'Starts a new simulation job batch. The batch is defined using one or more <code>SimulationJobRequest</code> objects. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9_\-=]*/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        })
        .exactOptional(),
      batchPolicy: z
        .object({
          timeoutInSeconds: z
            .intersection(
              BatchTimeoutInSecondsSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
                }),
            )
            .exactOptional(),
          maxConcurrency: z
            .intersection(
              MaxConcurrencySchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about the batch policy.' })
        .exactOptional(),
      createSimulationJobRequests: z
        .array(SimulationJobRequestSchema)
        .min(1)
        .max(1000)
        .meta({ description: 'A list of simulation job requests to create in the batch.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the deployment job batch.',
        })
        .exactOptional(),
    }),
  )
  .output(StartSimulationJobBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
