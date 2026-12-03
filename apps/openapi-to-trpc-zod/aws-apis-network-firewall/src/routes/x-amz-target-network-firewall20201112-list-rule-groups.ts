import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListRuleGroupsResponseSchema,
  ResourceManagedStatusSchema,
  ResourceManagedTypeSchema,
  RuleGroupTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListRuleGroupsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListRuleGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Scope: z
          .intersection(
            ResourceManagedStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.',
              }),
          )
          .exactOptional(),
        ManagedType: z
          .intersection(
            ResourceManagedTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates the general category of the Amazon Web Services managed rule group.',
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            RuleGroupTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
