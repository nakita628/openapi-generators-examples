import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListPoliciesRouter = t.router({
  getActionListPolicies: t.procedure
    .input(
      z.object({
        Scope: z.enum(['All', 'AWS', 'Local']).exactOptional(),
        OnlyAttached: z.boolean().exactOptional(),
        PathPrefix: z
          .string()
          .regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
          .min(1)
          .max(512)
          .exactOptional(),
        PolicyUsageFilter: z
          .enum(['PermissionsPolicy', 'PermissionsBoundary'])
          .meta({
            description:
              '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          })
          .exactOptional(),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        MaxItems: z.int().min(1).max(1000).exactOptional(),
        Action: z.literal('ListPolicies'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPolicies: t.procedure
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('ListPolicies'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
