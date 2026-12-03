import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(SuppressionGroupSchema))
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
    v.object({
      description: v.pipe(
        v.string(),
        v.description('A brief description of the suppression group.'),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the suppression group.'),
      ),
      is_default: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the default suppression group.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the suppression group.')),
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
  .input(v.object({ group_id: v.string() }))
  .output(
    v.intersect([
      SuppressionGroupRequestBaseSchema,
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the suppression group.'),
        ),
        last_email_sent_at: v.optional(v.nullable(v.string())),
        unsubscribes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of unsubscribes, or suppressions, in this group.'),
          ),
        ),
      }),
    ]),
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
  .input(v.object({ group_id: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ group_id: v.string() }))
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
  .input(v.object({ group_id: v.string() }))
  .output(
    v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('The list of email addresses belonging to the given suppression group.'),
    ),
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
    v.object({
      group_id: v.string(),
      recipient_emails: v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description('The array of email addresses to add or find.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        recipient_emails: v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.description('The email addresses you added to the unsubscribe group'),
        ),
      }),
    ),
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
    v.object({
      group_id: v.string(),
      recipient_emails: v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description('The array of email addresses to add or find.'),
      ),
    }),
  )
  .output(
    v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('The email address from your search that do exist in the suppression group.'),
    ),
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
  .input(v.object({ group_id: v.string(), email: v.string() }))
  .output(v.nullable(v.any()))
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
    v.array(
      v.object({
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A UNIX timestamp indicating when the suppression was created.'),
        ),
        email: v.pipe(v.string(), v.description('The email address that was suppressed.')),
        group_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The id of the suppression group that this email address belongs to.'),
        ),
        group_name: v.pipe(
          v.string(),
          v.description('The name of the suppression group that this email address belongs to.'),
        ),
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
    v.object({
      recipient_emails: v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description('The email addresses that are globally suppressed'),
      ),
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
  .input(v.object({ email: v.string() }))
  .output(
    v.object({
      recipient_email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
        ),
      ),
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
  .input(v.object({ email: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ email: v.string() }))
  .output(
    v.object({
      suppressions: v.pipe(
        v.array(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The description of the suppression group.'),
            ),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The id of the suppression group.'),
            ),
            is_default: v.pipe(
              v.boolean(),
              v.description('Indicates if the suppression group  is set as the default.'),
            ),
            name: v.pipe(v.string(), v.description('The name of the suppression group.')),
            suppressed: v.pipe(
              v.boolean(),
              v.description('Indicates if the given email address is suppressed for this group.'),
            ),
          }),
        ),
        v.description('The array of suppression groups.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
