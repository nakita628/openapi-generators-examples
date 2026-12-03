import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionTestTypeRouter = t.router({
  getActionTestType: t.procedure
    .input(
      v.object({
        Arn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        VersionId: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        LogDeliveryBucket: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]+/), v.minCodePoints(3), v.maxCodePoints(63)),
        ),
        Action: v.literal('TestType'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestType: t.procedure
    .input(v.object({ Action: v.literal('TestType'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
