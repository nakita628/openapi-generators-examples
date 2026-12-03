import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InlineResponse200Schema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        ip_address: z
          .string()
          .meta({ examples: ['195.154.25.40'] })
          .exactOptional(),
        fields: z
          .string()
          .meta({ examples: ['country,city,timezone'] })
          .exactOptional(),
      }),
    )
    .output(InlineResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
