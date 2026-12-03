import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OAuthAuthenticationSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthAuthenticationsListRouter = t.router({
  postOauthAuthenticationsList: t.procedure
    .input(PaginationSchema)
    .output(
      v.partial(
        v.object({
          data: v.array(OAuthAuthenticationSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
