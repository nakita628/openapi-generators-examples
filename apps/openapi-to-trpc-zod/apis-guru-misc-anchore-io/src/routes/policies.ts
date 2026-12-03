import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyBundleListSchema, PolicyBundleRecordSchema, PolicyBundleSchema } from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPolicies: t.procedure
    .input(z.object({ detail: z.boolean().exactOptional() }))
    .output(PolicyBundleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolicies: t.procedure
    .input(PolicyBundleSchema)
    .output(PolicyBundleRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPolicyId: t.procedure
    .input(z.object({ policyId: z.string(), detail: z.boolean().exactOptional() }))
    .output(PolicyBundleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesPolicyId: t.procedure
    .input(
      z.object({
        policyId: z.string(),
        active: z.boolean().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        policy_source: z
          .string()
          .meta({ description: 'Source location of where the policy bundle originated' })
          .exactOptional(),
        policybundle: PolicyBundleSchema.exactOptional(),
        userId: z
          .string()
          .meta({ description: 'UserId of the user that owns the bundle' })
          .exactOptional(),
      }),
    )
    .output(PolicyBundleListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPolicyId: t.procedure.input(z.object({ policyId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
