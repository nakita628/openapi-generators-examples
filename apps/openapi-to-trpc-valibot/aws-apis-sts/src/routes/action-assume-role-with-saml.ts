import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyDescriptorTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionAssumeRoleWithSAMLRouter = t.router({
  getActionAssumeRoleWithSAML: t.procedure
    .input(
      v.object({
        RoleArn: v.pipe(
          v.string(),
          v.regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        PrincipalArn: v.pipe(
          v.string(),
          v.regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        SAMLAssertion: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(100000)),
        PolicyArns: v.optional(v.array(PolicyDescriptorTypeSchema)),
        Policy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        DurationSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
        ),
        Action: v.literal('AssumeRoleWithSAML'),
        Version: v.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssumeRoleWithSAML: t.procedure
    .input(v.object({ Action: v.literal('AssumeRoleWithSAML'), Version: v.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
