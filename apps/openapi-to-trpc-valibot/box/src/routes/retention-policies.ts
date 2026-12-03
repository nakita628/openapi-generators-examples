import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RetentionPoliciesSchema,
  RetentionPolicyAssignmentsSchema,
  RetentionPolicyMaxExtensionLengthRequestSchema,
  RetentionPolicySchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../components'

const t = initTRPC.create()

export const retentionPoliciesRouter = t.router({
  getRetentionPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          policy_name: v.string(),
          policy_type: v.picklist(['finite', 'indefinite']),
          created_by_user_id: v.string(),
          fields: v.array(v.string()),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
          marker: v.string(),
        }),
      ),
    )
    .output(RetentionPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRetentionPolicies: t.procedure
    .input(
      v.object({
        policy_name: v.pipe(
          v.string(),
          v.description('The name for the retention policy.'),
          v.metadata({ examples: ['Some Policy Name'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The additional text description of the retention policy.'),
            v.metadata({ examples: ['Policy to retain all reports for at least one month'] }),
          ),
        ),
        policy_type: v.pipe(
          v.picklist(['finite', 'indefinite']),
          v.description(
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          ),
          v.metadata({ examples: ['finite'] }),
        ),
        disposition_action: v.pipe(
          v.picklist(['permanently_delete', 'remove_retention']),
          v.description(
            'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
          ),
          v.metadata({ examples: ['permanently_delete'] }),
        ),
        retention_length: v.optional(
          v.pipe(
            v.union([v.nullable(v.string()), v.number()]),
            v.description(
              'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
            ),
            v.metadata({ examples: ['365'] }),
          ),
        ),
        retention_type: v.optional(
          v.pipe(
            v.picklist(['modifiable', 'non_modifiable']),
            v.description(
              'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non_modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
            ),
            v.metadata({ examples: ['modifiable'] }),
          ),
        ),
        can_owner_extend_retention: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the owner of a file will be allowed to\nextend the retention.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        max_extension_length: v.optional(RetentionPolicyMaxExtensionLengthRequestSchema),
        are_owners_notified: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_notification_recipients: v.optional(
          v.pipe(
            v.array(UserMiniSchema),
            v.description(
              'A list of users notified when\nthe retention policy duration is about to end.',
            ),
          ),
        ),
      }),
    )
    .output(RetentionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPoliciesRetentionPolicyId: t.procedure
    .input(v.object({ retention_policy_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(RetentionPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRetentionPoliciesRetentionPolicyId: t.procedure
    .input(
      v.object({
        retention_policy_id: v.string(),
        policy_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name for the retention policy.'),
            v.metadata({ examples: ['Some Policy Name'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The additional text description of the retention policy.'),
            v.metadata({ examples: ['Policy to retain all reports for at least one month'] }),
          ),
        ),
        disposition_action: v.optional(
          v.pipe(
            v.union([
              v.picklist(['permanently_delete', 'remove_retention']),
              v.nullable(v.pipe(v.string(), v.regex(/.^/))),
            ]),
            v.description(
              "The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.\nYou can use `null` if you don't want to change `disposition_action`.",
            ),
            v.metadata({ examples: ['permanently_delete'] }),
          ),
        ),
        retention_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
            ),
            v.metadata({ examples: ['non-modifiable'] }),
          ),
        ),
        retention_length: v.optional(
          v.pipe(
            v.union([v.nullable(v.string()), v.number()]),
            v.description(
              'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
            ),
            v.metadata({ examples: ['365'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
            ),
            v.metadata({ examples: ['retired'] }),
          ),
        ),
        can_owner_extend_retention: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        max_extension_length: v.optional(RetentionPolicyMaxExtensionLengthRequestSchema),
        are_owners_notified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        custom_notification_recipients: v.optional(
          v.pipe(
            v.nullable(v.array(UserBaseSchema)),
            v.description('A list of users notified when the retention duration is about to end.'),
          ),
        ),
      }),
    )
    .output(RetentionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRetentionPoliciesRetentionPolicyId: t.procedure
    .input(v.object({ retention_policy_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPoliciesRetentionPolicyIdAssignments: t.procedure
    .input(
      v.object({
        retention_policy_id: v.string(),
        type: v.optional(v.picklist(['folder', 'enterprise', 'metadata_template'])),
        fields: v.optional(v.array(v.string())),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(RetentionPolicyAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
