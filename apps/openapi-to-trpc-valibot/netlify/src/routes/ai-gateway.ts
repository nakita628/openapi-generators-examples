import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProviderDefinitionSchema } from '../components'

const t = initTRPC.create()

export const aiGatewayRouter = t.router({
  getAiGatewayProviders: t.procedure
    .output(v.partial(v.object({ providers: v.record(v.string(), ProviderDefinitionSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
