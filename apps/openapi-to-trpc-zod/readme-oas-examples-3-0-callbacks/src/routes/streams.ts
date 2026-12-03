import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const streamsRouter = t.router({
  postStreams: t.procedure
    .input(z.object({ callbackUrl: z.url().meta({ examples: ['https://tonys-server.com'] }) }))
    .output(
      z
        .object({
          subscriptionId: z
            .string()
            .meta({
              description: 'this unique identifier allows management of the subscription',
              examples: ['2531329f-fb09-4ef7-887e-84e648214436'],
            }),
        })
        .meta({ description: 'subscription information' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
