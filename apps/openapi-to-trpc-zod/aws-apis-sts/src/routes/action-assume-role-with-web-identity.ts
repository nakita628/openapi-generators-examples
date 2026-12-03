import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyDescriptorTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionAssumeRoleWithWebIdentityRouter = t.router({
  getActionAssumeRoleWithWebIdentity: t.procedure
    .input(
      z.object({
        RoleArn: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/,
          )
          .min(20)
          .max(2048),
        RoleSessionName: z
          .string()
          .regex(/[\w+=,.@-]*/)
          .min(2)
          .max(64),
        WebIdentityToken: z.string().min(4).max(20000),
        ProviderId: z.string().min(4).max(2048).exactOptional(),
        PolicyArns: z.array(PolicyDescriptorTypeSchema).exactOptional(),
        Policy: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        DurationSeconds: z.int().min(900).max(43200).exactOptional(),
        Action: z.literal('AssumeRoleWithWebIdentity'),
        Version: z.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssumeRoleWithWebIdentity: t.procedure
    .input(
      z.object({
        Action: z.literal('AssumeRoleWithWebIdentity'),
        Version: z.literal('2011-06-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
