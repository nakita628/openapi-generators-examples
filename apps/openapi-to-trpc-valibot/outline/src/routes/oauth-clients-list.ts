import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OAuthClientSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsListRouter = t.router({
  postOauthClientsList: t.procedure
    .input(PaginationSchema)
    .output(
      v.partial(
        v.object({
          data: v.array(OAuthClientSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
