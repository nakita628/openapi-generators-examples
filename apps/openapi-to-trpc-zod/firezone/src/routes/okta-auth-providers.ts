import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OktaAuthProviderListResponseSchema, OktaAuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const oktaAuthProvidersRouter = t.router({
  getOktaAuthProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(OktaAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOktaAuthProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OktaAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
