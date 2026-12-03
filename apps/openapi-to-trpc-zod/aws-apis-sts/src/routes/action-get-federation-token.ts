import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyDescriptorTypeSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionGetFederationTokenRouter = t.router({
  getActionGetFederationToken: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .regex(/[\w+=,.@-]*/)
          .min(2)
          .max(32),
        Policy: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        PolicyArns: z.array(PolicyDescriptorTypeSchema).exactOptional(),
        DurationSeconds: z.int().min(900).max(129600).exactOptional(),
        Tags: z.array(TagSchema).max(50).exactOptional(),
        Action: z.literal('GetFederationToken'),
        Version: z.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetFederationToken: t.procedure
    .input(z.object({ Action: z.literal('GetFederationToken'), Version: z.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
