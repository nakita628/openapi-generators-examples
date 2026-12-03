import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        ownerID: z.string(),
        context: z.string(),
        status: z.string().exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        branch: z.string().exactOptional(),
        project_id: z.string().exactOptional(),
        build_number: z.string().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(z.array(DecisionLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnerOwnerIDContextContextDecision: t.procedure
    .input(
      z.object({
        ownerID: z.string(),
        context: z.string(),
        input: z.string(),
        metadata: z.object({}).exactOptional(),
      }),
    )
    .output(DecisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionSettings: t.procedure
    .input(z.object({ ownerID: z.string(), context: z.string() }))
    .output(DecisionSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnerOwnerIDContextContextDecisionSettings: t.procedure
    .input(
      z.object({ ownerID: z.string(), context: z.string(), enabled: z.boolean().exactOptional() }),
    )
    .output(DecisionSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionDecisionID: t.procedure
    .input(z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }))
    .output(DecisionLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle: t.procedure
    .input(z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }))
    .output(PolicyBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextPolicyBundle: t.procedure
    .input(z.object({ ownerID: z.string(), context: z.string() }))
    .output(PolicyBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnerOwnerIDContextContextPolicyBundle: t.procedure
    .input(
      z.object({
        ownerID: z.string(),
        context: z.string(),
        dry: z.boolean().exactOptional(),
        policies: z
          .record(z.string(), z.string().meta({ description: 'policy content' }))
          .exactOptional(),
      }),
    )
    .output(BundleDiffSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextPolicyBundlePolicyName: t.procedure
    .input(z.object({ ownerID: z.string(), context: z.string(), policyName: z.string() }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
