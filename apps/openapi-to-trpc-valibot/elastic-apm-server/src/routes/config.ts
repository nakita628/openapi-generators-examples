import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfigV1Agents: t.procedure
    .input(v.object({ 'service.name': v.string(), 'service.environment': v.optional(v.string()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigV1Agents: t.procedure
    .input(
      v.looseObject({
        CAPTURE_BODY: v.optional(v.pipe(v.string(), v.metadata({ examples: ['off'] }))),
        service: v.object({
          environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['all'] }))),
          name: v.pipe(v.string(), v.metadata({ examples: ['test-service'] })),
        }),
      }),
    )
    .output(
      v.partial(
        v.looseObject({
          capture_body: v.pipe(
            v.picklist(['off', 'errors', 'transactions', 'all']),
            v.description(
              'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
            ),
            v.metadata({ examples: ['off'] }),
          ),
          transaction_max_spans: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The maximum number of spans that are recorded per transaction.'),
            v.metadata({ examples: [500] }),
          ),
          transaction_sample_rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description('The agent samples transactions at this rate.'),
            v.metadata({ examples: [0.3] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigV1RumAgents: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
