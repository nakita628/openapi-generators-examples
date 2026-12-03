import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authorizeRouter = t.router({
  getAuthorize: t.procedure
    .input(
      z.object({
        provider: z.string().regex(/^[a-zA-Z0-9]+$/),
        scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
        invite_token: z.string().exactOptional(),
        redirect_to: z.url().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
