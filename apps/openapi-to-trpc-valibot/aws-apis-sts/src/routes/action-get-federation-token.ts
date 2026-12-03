import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyDescriptorTypeSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionGetFederationTokenRouter = t.router({
  getActionGetFederationToken: t.procedure
    .input(
      v.object({
        Name: v.pipe(v.string(), v.regex(/[\w+=,.@-]*/), v.minCodePoints(2), v.maxCodePoints(32)),
        Policy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        PolicyArns: v.optional(v.array(PolicyDescriptorTypeSchema)),
        DurationSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(129600)),
        ),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.maxLength(50))),
        Action: v.literal('GetFederationToken'),
        Version: v.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetFederationToken: t.procedure
    .input(v.object({ Action: v.literal('GetFederationToken'), Version: v.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
