import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchTimeoutInSecondsSchema,
  MaxConcurrencySchema,
  SimulationJobRequestSchema,
  StartSimulationJobBatchResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const startSimulationJobBatchRouter = t.router({
  postStartSimulationJobBatch: t.procedure
    .input(
      v.object({
        clientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\-=]*/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
        batchPolicy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                timeoutInSeconds: v.intersect([
                  BatchTimeoutInSecondsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
                    ),
                  ),
                ]),
                maxConcurrency: v.intersect([
                  MaxConcurrencySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the batch policy.'),
          ),
        ),
        createSimulationJobRequests: v.pipe(
          v.pipe(v.array(SimulationJobRequestSchema), v.minLength(1), v.maxLength(1000)),
          v.description('A list of simulation job requests to create in the batch.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A map that contains tag keys and tag values that are attached to the deployment job batch.',
            ),
          ),
        ),
      }),
    )
    .output(StartSimulationJobBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
