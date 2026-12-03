import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetSessionTokenRouter = t.router({
  getActionGetSessionToken: t.procedure
    .input(
      z.object({
        DurationSeconds: z.int().min(900).max(129600).exactOptional(),
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]*/)
          .min(9)
          .max(256)
          .exactOptional(),
        TokenCode: z.string().regex(/[\d]*/).length(6).exactOptional(),
        Action: z.literal('GetSessionToken'),
        Version: z.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSessionToken: t.procedure
    .input(z.object({ Action: z.literal('GetSessionToken'), Version: z.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
