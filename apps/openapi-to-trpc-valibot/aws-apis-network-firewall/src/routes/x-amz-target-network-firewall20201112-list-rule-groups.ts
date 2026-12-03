import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Scope: v.intersect([
            ResourceManagedStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.',
              ),
            ),
          ]),
          ManagedType: v.intersect([
            ResourceManagedTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Indicates the general category of the Amazon Web Services managed rule group.',
              ),
            ),
          ]),
          Type: v.intersect([
            RuleGroupTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
