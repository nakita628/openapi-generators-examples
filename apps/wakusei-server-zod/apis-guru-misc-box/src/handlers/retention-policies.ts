import { os } from '@orpc/server'
import * as z from 'zod'
import {
  RetentionPoliciesSchema,
  RetentionPolicyAssignmentsSchema,
  RetentionPolicySchema,
  UserMiniSchema,
} from '../components'

export const getRetentionPolicies = os
  .route({
    method: 'GET',
    path: '/retention_policies',
    tags: ['Retention policies'],
    summary: 'List retention policies',
    description: 'Retrieves all of the retention policies for an enterprise.',
    successDescription: 'Returns a list retention policies in the enterprise.',
  })
  .input(
    z.object({
      policy_name: z.string().exactOptional(),
      policy_type: z.enum(['finite', 'indefinite']).exactOptional(),
      created_by_user_id: z.string().exactOptional(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      marker: z.string().exactOptional(),
    }),
  )
  .output(RetentionPoliciesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRetentionPolicies = os
  .route({
    method: 'POST',
    path: '/retention_policies',
    tags: ['Retention policies'],
    summary: 'Create retention policy',
    description: 'Creates a retention policy.',
    successStatus: 201,
    successDescription: 'Returns a new retention policy object.',
  })
  .input(
    z.object({
      are_owners_notified: z
        .union([z.literal(true), z.literal(false)])
        .meta({
          description:
            'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
          examples: [true],
        })
        .exactOptional(),
      can_owner_extend_retention: z
        .union([z.literal(true), z.literal(false)])
        .meta({
          description: 'Whether the owner of a file will be allowed to\nextend the retention.',
          examples: [true],
        })
        .exactOptional(),
      custom_notification_recipients: z
        .array(UserMiniSchema)
        .meta({
          description:
            'A list of users notified when\nthe retention policy duration is about to end.',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The additional text description of the retention policy.',
          examples: ['Policy to retain all reports for at least one month'],
        })
        .exactOptional(),
      disposition_action: z
        .enum(['permanently_delete', 'remove_retention'])
        .meta({
          description:
            'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
          examples: ['permanently_delete'],
        }),
      policy_name: z
        .string()
        .meta({ description: 'The name for the retention policy', examples: ['Some Policy Name'] }),
      policy_type: z
        .enum(['finite', 'indefinite'])
        .meta({
          description:
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          examples: ['finite'],
        }),
      retention_length: z
        .string()
        .meta({
          description:
            'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
          examples: ['365'],
        })
        .exactOptional(),
      retention_type: z
        .enum(['modifiable', 'non-modifiable'])
        .meta({
          description:
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
          examples: ['modifiable'],
        })
        .exactOptional(),
    }),
  )
  .output(RetentionPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetentionPoliciesRetentionPolicyId = os
  .route({
    method: 'GET',
    path: '/retention_policies/{retention_policy_id}',
    tags: ['Retention policies'],
    summary: 'Get retention policy',
    description: 'Retrieves a retention policy.',
    successDescription: 'Returns the retention policy object.',
  })
  .input(
    z.object({
      retention_policy_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(RetentionPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRetentionPoliciesRetentionPolicyId = os
  .route({
    method: 'PUT',
    path: '/retention_policies/{retention_policy_id}',
    tags: ['Retention policies'],
    summary: 'Update retention policy',
    description: 'Updates a retention policy.',
    successDescription: 'Returns the updated retention policy object.',
  })
  .input(
    z.object({
      retention_policy_id: z.string(),
      are_owners_notified: z
        .union([z.literal(true), z.literal(false)])
        .meta({
          description:
            'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
          examples: [false],
        })
        .exactOptional(),
      can_owner_extend_retention: z
        .boolean()
        .meta({
          description:
            'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
          examples: [false],
        })
        .exactOptional(),
      custom_notification_recipients: z
        .array(UserMiniSchema)
        .meta({
          description: 'A list of users notified when the retention duration is about to end.',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The additional text description of the retention policy.',
          examples: ['Policy to retain all reports for at least one month'],
        })
        .exactOptional(),
      disposition_action: z
        .enum(['permanently_delete', 'remove_retention'])
        .meta({
          description:
            'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
          examples: ['permanently_delete'],
        })
        .exactOptional(),
      policy_name: z
        .string()
        .meta({ description: 'The name for the retention policy', examples: ['Some Policy Name'] })
        .exactOptional(),
      retention_length: z
        .string()
        .meta({
          description:
            'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
          examples: ['365'],
        })
        .exactOptional(),
      retention_type: z
        .string()
        .meta({
          description:
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
          examples: ['non-modifiable'],
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
          examples: ['retired'],
        })
        .exactOptional(),
    }),
  )
  .output(RetentionPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRetentionPoliciesRetentionPolicyId = os
  .route({
    method: 'DELETE',
    path: '/retention_policies/{retention_policy_id}',
    tags: ['Retention policies'],
    summary: 'Delete retention policy',
    description: 'Permanently deletes a retention policy.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the policy has been deleted.',
  })
  .input(z.object({ retention_policy_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetentionPoliciesRetentionPolicyIdAssignments = os
  .route({
    method: 'GET',
    path: '/retention_policies/{retention_policy_id}/assignments',
    tags: ['Retention policy assignments'],
    summary: 'List retention policy assignments',
    description:
      'Returns a list of all retention policy assignments associated with a specified\nretention policy.',
    successDescription:
      'Returns a list of the retention policy assignments associated with the\nspecified retention policy.',
  })
  .input(
    z.object({
      retention_policy_id: z.string(),
      type: z.enum(['folder', 'enterprise', 'metadata_template']).exactOptional(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(RetentionPolicyAssignmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
