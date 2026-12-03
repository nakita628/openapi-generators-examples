import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BundleDiffSchema,
  DecisionLogSchema,
  DecisionSchema,
  DecisionSettingsSchema,
  PolicyBundleSchema,
  PolicySchema,
} from '../components'

const t = initTRPC.create()

export const ownerRouter = t.router({
  getOwnerOwnerIDContextContextDecision: t.procedure
    .input(
      v.object({
        ownerID: v.string(),
        context: v.string(),
        status: v.optional(v.string()),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        branch: v.optional(v.string()),
        project_id: v.optional(v.string()),
        build_number: v.optional(v.string()),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(DecisionLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnerOwnerIDContextContextDecision: t.procedure
    .input(
      v.object({
        ownerID: v.string(),
        context: v.string(),
        input: v.string(),
        metadata: v.optional(v.object({})),
      }),
    )
    .output(DecisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionSettings: t.procedure
    .input(v.object({ ownerID: v.string(), context: v.string() }))
    .output(DecisionSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnerOwnerIDContextContextDecisionSettings: t.procedure
    .input(v.object({ ownerID: v.string(), context: v.string(), enabled: v.optional(v.boolean()) }))
    .output(DecisionSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionDecisionID: t.procedure
    .input(v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }))
    .output(DecisionLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle: t.procedure
    .input(v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }))
    .output(PolicyBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextPolicyBundle: t.procedure
    .input(v.object({ ownerID: v.string(), context: v.string() }))
    .output(PolicyBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnerOwnerIDContextContextPolicyBundle: t.procedure
    .input(
      v.object({
        ownerID: v.string(),
        context: v.string(),
        dry: v.optional(v.boolean()),
        policies: v.optional(
          v.record(v.string(), v.pipe(v.string(), v.description('policy content'))),
        ),
      }),
    )
    .output(BundleDiffSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextPolicyBundlePolicyName: t.procedure
    .input(v.object({ ownerID: v.string(), context: v.string(), policyName: v.string() }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
