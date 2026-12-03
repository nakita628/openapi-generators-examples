import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActionNameTypeSchema,
  ContextEntrySchema,
  PolicyDocumentTypeSchema,
  ResourceNameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ActionSimulateCustomPolicyRouter = t.router({
  getActionSimulateCustomPolicy: t.procedure
    .input(
      v.object({
        PolicyInputList: v.array(PolicyDocumentTypeSchema),
        PermissionsBoundaryPolicyInputList: v.optional(v.array(PolicyDocumentTypeSchema)),
        ActionNames: v.array(ActionNameTypeSchema),
        ResourceArns: v.optional(v.array(ResourceNameTypeSchema)),
        ResourcePolicy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(131072),
          ),
        ),
        ResourceOwner: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        CallerArn: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        ContextEntries: v.optional(v.array(ContextEntrySchema)),
        ResourceHandlingOption: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        Marker: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
        ),
        Action: v.literal('SimulateCustomPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSimulateCustomPolicy: t.procedure
    .input(
      v.object({
        MaxItems: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('SimulateCustomPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
