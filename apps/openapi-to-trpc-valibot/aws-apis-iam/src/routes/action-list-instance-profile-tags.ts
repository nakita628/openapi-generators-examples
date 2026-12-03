import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListInstanceProfileTagsRouter = t.router({
  getActionListInstanceProfileTags: t.procedure
    .input(
      v.object({
        InstanceProfileName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Marker: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
        ),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        Action: v.literal('ListInstanceProfileTags'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListInstanceProfileTags: t.procedure
    .input(
      v.object({
        MaxItems: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('ListInstanceProfileTags'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
