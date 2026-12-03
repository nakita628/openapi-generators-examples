import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyDescriptorTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionAssumeRoleWithSAMLRouter = t.router({
  getActionAssumeRoleWithSAML: t.procedure
    .input(
      z.object({
        RoleArn: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/,
          )
          .min(20)
          .max(2048),
        PrincipalArn: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/,
          )
          .min(20)
          .max(2048),
        SAMLAssertion: z.string().min(4).max(100000),
        PolicyArns: z.array(PolicyDescriptorTypeSchema).exactOptional(),
        Policy: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        DurationSeconds: z.int().min(900).max(43200).exactOptional(),
        Action: z.literal('AssumeRoleWithSAML'),
        Version: z.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssumeRoleWithSAML: t.procedure
    .input(z.object({ Action: z.literal('AssumeRoleWithSAML'), Version: z.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
