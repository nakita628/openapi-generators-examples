import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicLists: t.procedure
    .output(
      z.array(z.object({ uuid: z.string().exactOptional(), name: z.string().exactOptional() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicSubscription: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        list_uuids: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ has_optin: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
