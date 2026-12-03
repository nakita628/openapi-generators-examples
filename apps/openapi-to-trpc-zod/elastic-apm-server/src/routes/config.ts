import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfigV1Agents: t.procedure
    .input(
      z.object({ 'service.name': z.string(), 'service.environment': z.string().exactOptional() }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigV1Agents: t.procedure
    .input(
      z.looseObject({
        CAPTURE_BODY: z
          .string()
          .meta({ examples: ['off'] })
          .exactOptional(),
        service: z.object({
          environment: z
            .string()
            .meta({ examples: ['all'] })
            .exactOptional(),
          name: z.string().meta({ examples: ['test-service'] }),
        }),
      }),
    )
    .output(
      z.looseObject({
        capture_body: z
          .enum(['off', 'errors', 'transactions', 'all'])
          .meta({
            description:
              'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
            examples: ['off'],
          })
          .exactOptional(),
        transaction_max_spans: z
          .int()
          .min(0)
          .meta({
            description: 'The maximum number of spans that are recorded per transaction.',
            examples: [500],
          })
          .exactOptional(),
        transaction_sample_rate: z
          .float32()
          .min(0)
          .max(1)
          .meta({ description: 'The agent samples transactions at this rate.', examples: [0.3] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigV1RumAgents: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
