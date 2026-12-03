import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OAuthClientSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsListRouter = t.router({
  postOauthClientsList: t.procedure
    .input(PaginationSchema)
    .output(
      z.object({
        data: z.array(OAuthClientSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
