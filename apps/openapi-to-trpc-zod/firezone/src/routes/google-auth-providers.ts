import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GoogleAuthProviderListResponseSchema,
  GoogleAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const googleAuthProvidersRouter = t.router({
  getGoogleAuthProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(GoogleAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoogleAuthProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GoogleAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
