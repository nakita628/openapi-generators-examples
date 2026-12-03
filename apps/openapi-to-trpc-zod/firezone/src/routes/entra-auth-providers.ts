import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntraAuthProviderListResponseSchema, EntraAuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const entraAuthProvidersRouter = t.router({
  getEntraAuthProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(EntraAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntraAuthProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EntraAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
