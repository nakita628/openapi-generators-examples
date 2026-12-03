import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SuppressionGroupRequestBaseSchema,
  SuppressionGroupSchema,
  SuppressionsRequestSchema,
} from '../components'

export const getAsmGroups = os
  .route({
    method: 'GET',
    path: '/asm/groups',
    tags: ['Suppressions - Unsubscribe Groups'],
    summary: 'Retrieve all suppression groups associated with the user.',
    description:
      '**This endpoint allows you to retrieve a list of all suppression groups created by this user.**\n\nThis endpoint can also return information for multiple group IDs that you include in your request. To add a group ID to your request, simply append `?id=123456&id=123456`, with the appropriate group IDs.',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SuppressionGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAsmGroups = os
  .route({
    method: 'POST',
    path: '/asm/groups',
    tags: ['Suppressions - Unsubscribe Groups'],
    summary: 'Create a new suppression group',
    description:
      '**This endpoint allows you to create a new suppression group.**\n\nTo add an email address to the suppression group, [create a Suppression](https://sendgrid.api-docs.io/v3.0/suppressions-suppressions/add-suppressions-to-a-suppression-group).',
    successStatus: 201,
  })
  .input(SuppressionGroupRequestBaseSchema)
  .output(
    z.object({
      description: z
        .string()
        .meta({ description: 'A brief description of the suppression group.' }),
      id: z.int().meta({ description: 'The ID of the suppression group.' }),
      is_default: z
        .boolean()
        .meta({ description: 'Indicates if this is the default suppression group.' }),
      name: z.string().meta({ description: 'The name of the suppression group.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAsmGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/asm/groups/{group_id}',
    tags: ['Suppressions - Unsubscribe Groups'],
    summary: 'Get information on a single suppression group.',
    description: '**This endpoint allows you to retrieve a single suppression group.**',
  })
  .input(z.object({ group_id: z.string() }))
  .output(
    z.intersection(
      SuppressionGroupRequestBaseSchema,
      z.object({
        id: z.int().meta({ description: 'The ID of the suppression group.' }),
        last_email_sent_at: z.string().nullable().exactOptional(),
        unsubscribes: z
          .int()
          .meta({ description: 'The number of unsubscribes, or suppressions, in this group.' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAsmGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/asm/groups/{group_id}',
    tags: ['Suppressions - Unsubscribe Groups'],
    summary: 'Delete a Suppression Group',
    description:
      '**This endpoint allows you to delete a suppression group.**\n\nIf a recipient uses the "one-click unsubscribe" option on an email associated with a deleted group, that recipient will be added to the global suppression list.\n\nDeleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
    successStatus: 204,
  })
  .input(z.object({ group_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAsmGroupsGroupId = os
  .route({
    method: 'PATCH',
    path: '/asm/groups/{group_id}',
    tags: ['Suppressions - Unsubscribe Groups'],
    summary: 'Update a suppression group.',
    description: '**This endpoint allows you to update or change a suppression group.**',
    successStatus: 201,
  })
  .input(z.object({ group_id: z.string() }))
  .output(SuppressionGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAsmGroupsGroupIdSuppressions = os
  .route({
    method: 'GET',
    path: '/asm/groups/{group_id}/suppressions',
    tags: ['Suppressions - Suppressions'],
    summary: 'Retrieve all suppressions for a suppression group',
    description:
      '**This endpoint allows you to retrieve all suppressed email addresses belonging to the given group.**',
  })
  .input(z.object({ group_id: z.string() }))
  .output(
    z
      .array(z.email())
      .meta({
        description: 'The list of email addresses belonging to the given suppression group.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAsmGroupsGroupIdSuppressions = os
  .route({
    method: 'POST',
    path: '/asm/groups/{group_id}/suppressions',
    tags: ['Suppressions - Suppressions'],
    summary: 'Add suppressions to a suppression group',
    description:
      '**This endpoint allows you to add email addresses to an unsubscribe group.**\n\nIf you attempt to add suppressions to a group that has been deleted or does not exist, the suppressions will be added to the global suppressions list.',
    successStatus: 201,
  })
  .input(
    z.object({
      group_id: z.string(),
      recipient_emails: z
        .array(z.email())
        .meta({ description: 'The array of email addresses to add or find.' }),
    }),
  )
  .output(
    z.object({
      recipient_emails: z
        .array(z.email())
        .meta({ description: 'The email addresses you added to the unsubscribe group' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAsmGroupsGroupIdSuppressionsSearch = os
  .route({
    method: 'POST',
    path: '/asm/groups/{group_id}/suppressions/search',
    tags: ['Suppressions - Suppressions'],
    summary: 'Search for suppressions within a group',
    description:
      '**This endpoint allows you to search a suppression group for multiple suppressions.**\n\nWhen given a list of email addresses and a group ID, this endpoint will only return the email addresses that have been unsubscribed from the given group.',
  })
  .input(
    z.object({
      group_id: z.string(),
      recipient_emails: z
        .array(z.email())
        .meta({ description: 'The array of email addresses to add or find.' }),
    }),
  )
  .output(
    z
      .array(z.email())
      .meta({
        description: 'The email address from your search that do exist in the suppression group.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAsmGroupsGroupIdSuppressionsEmail = os
  .route({
    method: 'DELETE',
    path: '/asm/groups/{group_id}/suppressions/{email}',
    tags: ['Suppressions - Suppressions'],
    summary: 'Delete a suppression from a suppression group',
    description:
      '**This endpoint allows you to remove a suppressed email address from the given suppression group.**\n\nRemoving an address will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
    successStatus: 204,
  })
  .input(z.object({ group_id: z.string(), email: z.string() }))
  .output(z.any().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAsmSuppressions = os
  .route({
    method: 'GET',
    path: '/asm/suppressions',
    tags: ['Suppressions - Suppressions'],
    summary: 'Retrieve all suppressions',
    description: '**This endpoint allows you to retrieve a list of all suppressions.**',
  })
  .output(
    z.array(
      z.object({
        created_at: z
          .int()
          .meta({ description: 'A UNIX timestamp indicating when the suppression was created.' }),
        email: z.string().meta({ description: 'The email address that was suppressed.' }),
        group_id: z
          .int()
          .meta({
            description: 'The id of the suppression group that this email address belongs to.',
          }),
        group_name: z
          .string()
          .meta({
            description: 'The name of the suppression group that this email address belongs to.',
          }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAsmSuppressionsGlobal = os
  .route({
    method: 'POST',
    path: '/asm/suppressions/global',
    tags: ['Suppressions - Global Suppressions'],
    summary: 'Add recipient addresses to the global suppression group.',
    description:
      '**This endpoint allows you to add one or more email addresses to the global suppressions group.**',
    successStatus: 201,
  })
  .input(SuppressionsRequestSchema)
  .output(
    z.object({
      recipient_emails: z
        .array(z.email())
        .meta({ description: 'The email addresses that are globally suppressed' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAsmSuppressionsGlobalEmail = os
  .route({
    method: 'GET',
    path: '/asm/suppressions/global/{email}',
    tags: ['Suppressions - Global Suppressions'],
    summary: 'Retrieve a Global Suppression',
    description:
      '**This endpoint allows you to retrieve a global suppression. You can also use this endpoint to confirm if an email address is already globally suppresed.**\n\nIf the email address you include in the URL path parameter `{email}` is already globally suppressed, the response will include that email address. If the address you enter for `{email}` is not globally suppressed, an empty JSON object `{}` will be returned.',
  })
  .input(z.object({ email: z.string() }))
  .output(
    z.object({
      recipient_email: z
        .email()
        .meta({
          description:
            'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAsmSuppressionsGlobalEmail = os
  .route({
    method: 'DELETE',
    path: '/asm/suppressions/global/{email}',
    tags: ['Suppressions - Global Suppressions'],
    summary: 'Delete a Global Suppression',
    description:
      '**This endpoint allows you to remove an email address from the global suppressions group.**\n\nDeleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
    successStatus: 204,
  })
  .input(z.object({ email: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAsmSuppressionsEmail = os
  .route({
    method: 'GET',
    path: '/asm/suppressions/{email}',
    tags: ['Suppressions - Suppressions'],
    summary: 'Retrieve all suppression groups for an email address',
    description:
      '**This endpoint returns a list of all groups from which the given email address has been unsubscribed.**',
  })
  .input(z.object({ email: z.string() }))
  .output(
    z.object({
      suppressions: z
        .array(
          z.object({
            description: z
              .string()
              .meta({ description: 'The description of the suppression group.' }),
            id: z.int().meta({ description: 'The id of the suppression group.' }),
            is_default: z
              .boolean()
              .meta({ description: 'Indicates if the suppression group  is set as the default.' }),
            name: z.string().meta({ description: 'The name of the suppression group.' }),
            suppressed: z
              .boolean()
              .meta({
                description: 'Indicates if the given email address is suppressed for this group.',
              }),
          }),
        )
        .meta({ description: 'The array of suppression groups.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
