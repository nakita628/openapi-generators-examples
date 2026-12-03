import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(SuppressionGroupSchema).array())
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
    type({
      description: type('string').describe('A brief description of the suppression group.'),
      id: type('number.integer').describe('The ID of the suppression group.'),
      is_default: type('boolean').describe('Indicates if this is the default suppression group.'),
      name: type('string').describe('The name of the suppression group.'),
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
  .input(type({ group_id: type('string') }))
  .output(
    type(SuppressionGroupRequestBaseSchema).and(
      type({
        id: type('number.integer').describe('The ID of the suppression group.'),
        'last_email_sent_at?': 'string | null',
        'unsubscribes?': type('number.integer').describe(
          'The number of unsubscribes, or suppressions, in this group.',
        ),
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
  .input(type({ group_id: type('string') }))
  .output(type({}))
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
  .input(type({ group_id: type('string') }))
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
  .input(type({ group_id: type('string') }))
  .output(
    type('string.email[]').describe(
      'The list of email addresses belonging to the given suppression group.',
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
    type({
      group_id: type('string'),
      recipient_emails: type('string.email[]').describe(
        'The array of email addresses to add or find.',
      ),
    }),
  )
  .output(
    type({
      'recipient_emails?': type('string.email[]').describe(
        'The email addresses you added to the unsubscribe group',
      ),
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
    type({
      group_id: type('string'),
      recipient_emails: type('string.email[]').describe(
        'The array of email addresses to add or find.',
      ),
    }),
  )
  .output(
    type('string.email[]').describe(
      'The email address from your search that do exist in the suppression group.',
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
  .input(type({ group_id: type('string'), email: type('string') }))
  .output(type('unknown | null'))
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
    type(
      type({
        created_at: type('number.integer').describe(
          'A UNIX timestamp indicating when the suppression was created.',
        ),
        email: type('string').describe('The email address that was suppressed.'),
        group_id: type('number.integer').describe(
          'The id of the suppression group that this email address belongs to.',
        ),
        group_name: type('string').describe(
          'The name of the suppression group that this email address belongs to.',
        ),
      }),
    ).array(),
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
    type({
      recipient_emails: type('string.email[]').describe(
        'The email addresses that are globally suppressed',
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
  .input(type({ email: type('string') }))
  .output(
    type({
      recipient_email: type('string.email').describe(
        'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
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
  .input(type({ email: type('string') }))
  .output(type({}))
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
  .input(type({ email: type('string') }))
  .output(
    type({
      suppressions: type(
        type({
          description: type('string').describe('The description of the suppression group.'),
          id: type('number.integer').describe('The id of the suppression group.'),
          is_default: type('boolean').describe(
            'Indicates if the suppression group  is set as the default.',
          ),
          name: type('string').describe('The name of the suppression group.'),
          suppressed: type('boolean').describe(
            'Indicates if the given email address is suppressed for this group.',
          ),
        }),
      )
        .array()
        .describe('The array of suppression groups.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
