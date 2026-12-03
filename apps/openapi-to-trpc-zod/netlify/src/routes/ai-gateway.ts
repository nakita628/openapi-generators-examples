import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProviderDefinitionSchema } from '../components'

const t = initTRPC.create()

export const aiGatewayRouter = t.router({
  getAiGatewayProviders: t.procedure
    .output(z.object({ providers: z.record(z.string(), ProviderDefinitionSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
