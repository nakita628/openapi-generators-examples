import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePolicyRouter = t.router({
  getActionCreatePolicy: t.procedure
    .input(
      z.object({
        PolicyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        Path: z
          .string()
          .regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
          .min(1)
          .max(512)
          .exactOptional(),
        PolicyDocument: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(131072),
        Description: z.string().max(1000).exactOptional(),
        Tags: z.array(TagSchema).max(50).exactOptional(),
        Action: z.literal('CreatePolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePolicy: t.procedure
    .input(z.object({ Action: z.literal('CreatePolicy'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
