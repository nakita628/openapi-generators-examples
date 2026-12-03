import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OAuthAuthenticationSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthAuthenticationsListRouter = t.router({
  postOauthAuthenticationsList: t.procedure
    .input(PaginationSchema)
    .output(
      z.object({
        data: z.array(OAuthAuthenticationSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
