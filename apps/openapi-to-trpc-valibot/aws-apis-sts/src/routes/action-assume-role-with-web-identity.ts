import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyDescriptorTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionAssumeRoleWithWebIdentityRouter = t.router({
  getActionAssumeRoleWithWebIdentity: t.procedure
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
        RoleSessionName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]*/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        WebIdentityToken: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(20000)),
        ProviderId: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(2048))),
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
        Action: v.literal('AssumeRoleWithWebIdentity'),
        Version: v.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssumeRoleWithWebIdentity: t.procedure
    .input(
      v.object({
        Action: v.literal('AssumeRoleWithWebIdentity'),
        Version: v.literal('2011-06-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
