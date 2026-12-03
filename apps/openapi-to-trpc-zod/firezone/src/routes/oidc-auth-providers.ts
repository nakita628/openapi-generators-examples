import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OIDCAuthProviderListResponseSchema, OIDCAuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const oidcAuthProvidersRouter = t.router({
  getOidcAuthProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(OIDCAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOidcAuthProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OIDCAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
