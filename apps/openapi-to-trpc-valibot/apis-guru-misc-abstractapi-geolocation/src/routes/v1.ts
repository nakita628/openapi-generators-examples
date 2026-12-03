import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InlineResponse200Schema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        ip_address: v.optional(v.pipe(v.string(), v.metadata({ examples: ['195.154.25.40'] }))),
        fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['country,city,timezone'] }))),
      }),
    )
    .output(InlineResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
