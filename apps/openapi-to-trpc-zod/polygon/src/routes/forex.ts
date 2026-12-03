import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const forexRouter = t.router({
  getForexV1Exchanges: t.procedure
    .input(z.object({ limit: z.int().min(1).max(1000).default(100).exactOptional() }))
    .output(
      z.object({
        next_url: z
          .string()
          .meta({ description: 'If present, this value can be used to fetch the next page.' })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .array(
            z.object({
              id: z
                .string()
                .meta({
                  description: 'Numeric identifier for the forex trading venue or institution.',
                }),
              name: z
                .string()
                .meta({
                  description:
                    'Full name of the foreign exchange trading venue, platform, or financial institution.',
                }),
              type: z
                .string()
                .meta({
                  description:
                    "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
                }),
            }),
          )
          .meta({ description: 'The results for this request.' }),
        status: z.literal('OK').meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
