import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooksIntegrationIdToken: t.procedure
    .input(z.object({ integrationId: z.string(), token: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooksIntegrationIdToken: t.procedure
    .input(
      z.object({
        integrationId: z.string(),
        token: z.string(),
        text: z.string().meta({ description: 'The message text to post.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
