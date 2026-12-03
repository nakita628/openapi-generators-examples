import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PolicyDescriptorTypeSchema,
  ProvidedContextSchema,
  TagKeyTypeSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionAssumeRoleRouter = t.router({
  getActionAssumeRole: t.procedure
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
        Tags: v.optional(v.pipe(v.array(TagSchema), v.maxLength(50))),
        TransitiveTagKeys: v.optional(v.pipe(v.array(TagKeyTypeSchema), v.maxLength(50))),
        ExternalId: v.optional(
          v.pipe(v.string(), v.regex(/[\w+=,.@:\/-]*/), v.minCodePoints(2), v.maxCodePoints(1224)),
        ),
        SerialNumber: v.optional(
          v.pipe(v.string(), v.regex(/[\w+=\/:,.@-]*/), v.minCodePoints(9), v.maxCodePoints(256)),
        ),
        TokenCode: v.optional(v.pipe(v.string(), v.regex(/[\d]*/), v.codePoints(6))),
        SourceIdentity: v.optional(
          v.pipe(v.string(), v.regex(/[\w+=,.@-]*/), v.minCodePoints(2), v.maxCodePoints(64)),
        ),
        ProvidedContexts: v.optional(v.pipe(v.array(ProvidedContextSchema), v.maxLength(5))),
        Action: v.literal('AssumeRole'),
        Version: v.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssumeRole: t.procedure
    .input(v.object({ Action: v.literal('AssumeRole'), Version: v.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
