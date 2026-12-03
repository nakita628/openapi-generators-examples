import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListRuleGroupsResponseSchema,
  ResourceManagedStatusSchema,
  ResourceManagedTypeSchema,
  RuleGroupTypeSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112ListRuleGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups',
    description:
      'Retrieves the metadata for the rule groups that you have defined. Depending on your setting for max results and the number of rule groups, a single call might not return the full list. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Scope: v.optional(
        v.intersect([
          ResourceManagedStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.',
            ),
          ),
        ]),
      ),
      ManagedType: v.optional(
        v.intersect([
          ResourceManagedTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the general category of the Amazon Web Services managed rule group.',
            ),
          ),
        ]),
      ),
      Type: v.optional(
        v.intersect([
          RuleGroupTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListRuleGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
