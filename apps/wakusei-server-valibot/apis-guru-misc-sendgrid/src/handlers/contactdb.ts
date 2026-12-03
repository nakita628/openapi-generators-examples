import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ContactdbCustomFieldWithIdSchema,
  ContactdbListSchema,
  ContactdbRecipientCountSchema,
  ContactdbRecipientResponseSchema,
  ContactdbRecipientSchema,
  ContactdbSegmentsConditionsSchema,
  ContactdbSegmentsSchema,
  ContactdbSegmentsWithIdSchema,
  GlobalErrorResponseSchemaSchema,
} from '../components'

export const getContactdbCustomFields = os
  .route({
    method: 'GET',
    path: '/contactdb/custom_fields',
    tags: ['Contacts API - Custom Fields'],
    summary: 'Retrieve all custom fields',
    description: '**This endpoint allows you to retrieve all custom fields.**',
  })
  .output(v.object({ custom_fields: v.array(ContactdbCustomFieldWithIdSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactdbCustomFields = os
  .route({
    method: 'POST',
    path: '/contactdb/custom_fields',
    tags: ['Contacts API - Custom Fields'],
    summary: 'Create a Custom Field',
    description:
      '**This endpoint allows you to create a custom field.**\n\n**You can create up to 120 custom fields.**',
    successStatus: 201,
  })
  .input(
    v.pipe(
      v.partial(v.object({ name: v.string(), type: v.string() })),
      v.metadata({ examples: [{ name: 'pet', type: 'text' }] }),
    ),
  )
  .output(ContactdbCustomFieldWithIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbCustomFieldsCustomFieldId = os
  .route({
    method: 'GET',
    path: '/contactdb/custom_fields/{custom_field_id}',
    tags: ['Contacts API - Custom Fields'],
    summary: 'Retrieve a Custom Field',
    description: '**This endpoint allows you to retrieve a custom field by ID.**',
  })
  .input(
    v.object({
      custom_field_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ContactdbCustomFieldWithIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactdbCustomFieldsCustomFieldId = os
  .route({
    method: 'DELETE',
    path: '/contactdb/custom_fields/{custom_field_id}',
    tags: ['Contacts API - Custom Fields'],
    summary: 'Delete a Custom Field',
    description: '**This endpoint allows you to delete a custom field by ID.**',
    successStatus: 202,
  })
  .input(
    v.object({
      custom_field_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(GlobalErrorResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbLists = os
  .route({
    method: 'GET',
    path: '/contactdb/lists',
    tags: ['Contacts API - Lists'],
    summary: 'Retrieve all lists',
    description:
      "**This endpoint allows you to retrieve all of your recipient lists. If you don't have any lists, an empty array will be returned.**",
  })
  .output(v.object({ lists: v.array(ContactdbListSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactdbLists = os
  .route({
    method: 'POST',
    path: '/contactdb/lists',
    tags: ['Contacts API - Lists'],
    summary: 'Create a List',
    description: '**This endpoint allows you to create a list for your recipients.**',
    successStatus: 201,
  })
  .input(
    v.pipe(v.object({ name: v.string() }), v.metadata({ examples: [{ name: 'your list name' }] })),
  )
  .output(ContactdbListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactdbLists = os
  .route({
    method: 'DELETE',
    path: '/contactdb/lists',
    tags: ['Contacts API - Lists'],
    summary: 'Delete Multiple lists',
    description: '**This endpoint allows you to delete multiple recipient lists.**',
    successStatus: 204,
  })
  .input(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.metadata({ examples: [[1, 2, 3, 4]] })))
  .output(v.nullable(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbListsListId = os
  .route({
    method: 'GET',
    path: '/contactdb/lists/{list_id}',
    tags: ['Contacts API - Lists'],
    summary: 'Retrieve a single list',
    description: '**This endpoint allows you to retrieve a single recipient list.**',
  })
  .input(v.object({ list_id: v.string() }))
  .output(ContactdbListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactdbListsListId = os
  .route({
    method: 'DELETE',
    path: '/contactdb/lists/{list_id}',
    tags: ['Contacts API - Lists'],
    summary: 'Delete a List',
    description:
      '**This endpoint allows you to delete a specific recipient list with the given ID.**',
    successStatus: 202,
  })
  .input(
    v.object({
      list_id: v.string(),
      delete_contacts: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.union([v.literal(true), v.literal(false)]),
        ),
      ),
    }),
  )
  .output(v.nullable(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactdbListsListId = os
  .route({
    method: 'PATCH',
    path: '/contactdb/lists/{list_id}',
    tags: ['Contacts API - Lists'],
    summary: 'Update a List',
    description: '**This endpoint allows you to update the name of one of your recipient lists.**',
  })
  .input(
    v.object({
      list_id: v.string(),
      name: v.pipe(v.string(), v.description('The new name for your list. ')),
    }),
  )
  .output(
    v.partial(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the list')),
        name: v.pipe(v.string(), v.description('The new name for the list')),
        recipient_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of recipients on the list'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbListsListIdRecipients = os
  .route({
    method: 'GET',
    path: '/contactdb/lists/{list_id}/recipients',
    tags: ['Contacts API - Lists'],
    summary: 'Retrieve all recipients on a List',
    description:
      '**This endpoint allows you to retrieve all recipients on the list with the given ID.**',
  })
  .input(
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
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
  .output(v.partial(v.object({ recipients: v.array(ContactdbRecipientSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactdbListsListIdRecipients = os
  .route({
    method: 'POST',
    path: '/contactdb/lists/{list_id}/recipients',
    tags: ['Contacts API - Lists'],
    summary: 'Add Multiple Recipients to a List',
    description:
      '**This endpoint allows you to add multiple recipients to a list.**\n\nAdds existing recipients to a list, passing in the recipient IDs to add. Recipient IDs should be passed exactly as they are returned from recipient endpoints.',
    successStatus: 201,
  })
  .input(
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.nullable(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactdbListsListIdRecipientsRecipientId = os
  .route({
    method: 'POST',
    path: '/contactdb/lists/{list_id}/recipients/{recipient_id}',
    tags: ['Contacts API - Lists'],
    summary: 'Add a Single Recipient to a List',
    description: '**This endpoint allows you to add a single recipient to a list.**',
    successStatus: 201,
  })
  .input(
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      recipient_id: v.string(),
    }),
  )
  .output(v.nullable(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactdbListsListIdRecipientsRecipientId = os
  .route({
    method: 'DELETE',
    path: '/contactdb/lists/{list_id}/recipients/{recipient_id}',
    tags: ['Contacts API - Lists'],
    summary: 'Delete a Single Recipient from a Single List',
    description: '**This endpoint allows you to delete a single recipient from a list.**',
    successStatus: 204,
  })
  .input(
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      recipient_id: v.string(),
    }),
  )
  .output(v.nullable(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbRecipients = os
  .route({
    method: 'GET',
    path: '/contactdb/recipients',
    tags: ['Contacts API - Recipients'],
    summary: 'Retrieve recipients',
    description:
      '**This endpoint allows you to retrieve all of your Marketing Campaigns recipients.**\n\nBatch deletion of a page makes it possible to receive an empty page of recipients before reaching the end of\nthe list of recipients. To avoid this issue; iterate over pages until a 404 is retrieved.',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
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
  .output(v.object({ recipients: v.array(v.object({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactdbRecipients = os
  .route({
    method: 'POST',
    path: '/contactdb/recipients',
    tags: ['Contacts API - Recipients'],
    summary: 'Add recipients',
    description:
      '**This endpoint allows you to add a Marketing Campaigns recipient.**\n\nYou can add custom field data as a parameter on this endpoint. We have provided an example using some of the default custom fields SendGrid provides.\n\nThe rate limit is three requests every 2 seconds. You can upload 1000  contacts per request. So the maximum upload rate is 1500 recipients per second.',
    successStatus: 201,
  })
  .input(
    v.pipe(
      v.array(
        v.object({
          age: v.optional(v.pipe(v.number(), v.integer())),
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The email address of the recipient.'),
          ),
          first_name: v.optional(
            v.pipe(v.string(), v.description('The first name of the recipient.')),
          ),
          last_name: v.optional(
            v.pipe(v.string(), v.description('The last name of the recipient.')),
          ),
        }),
      ),
      v.metadata({
        examples: [
          [
            { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
            { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
          ],
        ],
      }),
    ),
  )
  .output(ContactdbRecipientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactdbRecipients = os
  .route({
    method: 'DELETE',
    path: '/contactdb/recipients',
    tags: ['Contacts API - Recipients'],
    summary: 'Delete Recipients',
    description:
      '**This endpoint allows you to deletes one or more recipients.**\n\nThe body of an API call to this endpoint must include an array of recipient IDs of the recipients you want to delete.',
  })
  .input(
    v.pipe(v.array(v.string()), v.metadata({ examples: [['recipient_id1', 'recipient_id2']] })),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactdbRecipients = os
  .route({
    method: 'PATCH',
    path: '/contactdb/recipients',
    tags: ['Contacts API - Recipients'],
    summary: 'Update Recipient',
    description:
      '**This endpoint allows you to update one or more recipients.**\n\nThe body of an API call to this endpoint must include an array of one or more recipient objects.\n\nIt is of note that you can add custom field data as parameters on recipient objects. We have provided an example using some of the default custom fields SendGrid provides.',
    successStatus: 201,
  })
  .input(
    v.pipe(
      v.array(
        v.object({
          email: v.pipe(v.string(), v.email()),
          first_name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The first name of the recipient. This is one of the default custom fields.',
              ),
            ),
          ),
          last_name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The last name of the recipient. This is one of the default custom fields.',
              ),
            ),
          ),
        }),
      ),
      v.metadata({
        examples: [[{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }]],
      }),
    ),
  )
  .output(ContactdbRecipientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbRecipientsBillableCount = os
  .route({
    method: 'GET',
    path: '/contactdb/recipients/billable_count',
    tags: ['Contacts API - Recipients'],
    summary: 'Retrieve the count of billable recipients',
    description:
      '**This endpoint allows you to retrieve the number of Marketing Campaigns recipients that you will be billed for.**\n\nYou are billed for marketing campaigns based on the highest number of recipients you have had in your account at one time. This endpoint will allow you to know the current billable count value.',
  })
  .output(ContactdbRecipientCountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbRecipientsCount = os
  .route({
    method: 'GET',
    path: '/contactdb/recipients/count',
    tags: ['Contacts API - Recipients'],
    summary: 'Retrieve a Count of Recipients',
    description:
      '**This endpoint allows you to retrieve the total number of Marketing Campaigns recipients.**',
  })
  .output(ContactdbRecipientCountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbRecipientsSearch = os
  .route({
    method: 'GET',
    path: '/contactdb/recipients/search',
    tags: ['Contacts API - Recipients'],
    summary: 'Search recipients',
    description:
      "**This endpoint allows you to perform a search on all of your Marketing Campaigns recipients.**\n\nfield_name:\n\n* is a variable that is substituted for your actual custom field name from your recipient.\n* Text fields must be url-encoded. Date fields are searchable only by unix timestamp (e.g. 2/2/2015 becomes 1422835200)\n* If field_name is a 'reserved' date field, such as created_at or updated_at, the system will internally convert\nyour epoch time to a date range encompassing the entire day. For example, an epoch time of 1422835600 converts to\nMon, 02 Feb 2015 00:06:40 GMT, but internally the system will search from Mon, 02 Feb 2015 00:00:00 GMT through\nMon, 02 Feb 2015 23:59:59 GMT.",
  })
  .input(v.object({ '{field_name}': v.optional(v.string()) }))
  .output(v.partial(v.object({ recipients: v.array(ContactdbRecipientSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactdbRecipientsSearch = os
  .route({
    method: 'POST',
    path: '/contactdb/recipients/search',
    tags: ['Contacts API - Recipients'],
    summary: 'Search recipients',
    description:
      '<p>\n  Search using segment conditions without actually creating a segment.\n  Body contains a JSON object with <code>conditions</code>, a list of conditions as described below, and an optional <code>list_id</code>, which is a valid list ID for a list to limit the search on.\n</p>\n\n<p>\n  Valid operators for create and update depend on the type of the field for which you are searching.\n</p>\n\n<ul>\n  <li>Dates:\n    <ul>\n      <li>"eq", "ne", "lt" (before), "gt" (after)\n        <ul>\n          <li>You may use MM/DD/YYYY for day granularity or an epoch for second granularity.</li>\n        </ul>\n      </li>\n      <li>"empty", "not_empty"</li>\n      <li>"is within"\n        <ul>\n          <li>You may use an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 date format</a> or the # of days.</li>\n        </ul>\n      </li>\n    </ul>\n  </li>\n  <li>Text: "contains", "eq" (is - matches the full field), "ne" (is not - matches any field where the entire field is not the condition value), "empty", "not_empty"</li>\n  <li>Numbers: "eq", "lt", "gt", "empty", "not_empty"</li>\n  <li>Email Clicks and Opens: "eq" (opened), "ne" (not opened)</li>\n</ul>\n\n<p>\n  Field values must all be a string.\n</p>\n\n<p>\n  Search conditions using "eq" or "ne" for email clicks and opens should provide a "field" of either <code>clicks.campaign_identifier</code> or <code>opens.campaign_identifier</code>.\n  The condition value should be a string containing the id of a completed campaign.\n</p>\n\n<p>\n  Search conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.\n  The first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or".\n</p>',
  })
  .input(
    v.pipe(
      v.object({
        conditions: v.array(v.any()),
        list_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
      v.metadata({
        examples: [
          {
            conditions: [
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
            ],
            list_id: -27497588,
          },
        ],
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        recipient_count: v.pipe(v.number(), v.integer()),
        recipients: v.array(
          v.partial(
            v.object({
              created_at: v.pipe(v.number(), v.integer()),
              custom_fields: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    type: v.string(),
                    value: v.union([v.pipe(v.number(), v.integer()), v.string()]),
                  }),
                ),
              ),
              email: v.string(),
              first_name: v.string(),
              id: v.string(),
              last_clicked: v.pipe(v.number(), v.integer()),
              last_emailed: v.pipe(v.number(), v.integer()),
              last_opened: v.pipe(v.number(), v.integer()),
              updated_at: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbRecipientsRecipientId = os
  .route({
    method: 'GET',
    path: '/contactdb/recipients/{recipient_id}',
    tags: ['Contacts API - Recipients'],
    summary: 'Retrieve a single recipient',
    description:
      '**This endpoint allows you to retrieve a single recipient by ID from your contact database.**',
  })
  .input(v.object({ recipient_id: v.string() }))
  .output(ContactdbRecipientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactdbRecipientsRecipientId = os
  .route({
    method: 'DELETE',
    path: '/contactdb/recipients/{recipient_id}',
    tags: ['Contacts API - Recipients'],
    summary: 'Delete a Recipient',
    description:
      '**This endpoint allows you to delete a single recipient with the given ID from your contact database.**\n\n> Use this to permanently delete your recipients from all of your contact lists and all segments if required by applicable law.',
    successStatus: 204,
  })
  .input(v.object({ recipient_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbRecipientsRecipientIdLists = os
  .route({
    method: 'GET',
    path: '/contactdb/recipients/{recipient_id}/lists',
    tags: ['Contacts API - Recipients'],
    summary: 'Retrieve the lists that a recipient is on',
    description:
      '**This endpoint allows you to retrieve the lists that a given recipient belongs to.**\n\nEach recipient can be on many lists. This endpoint gives you all of the lists that any one recipient has been added to.',
  })
  .input(v.object({ recipient_id: v.string() }))
  .output(v.partial(v.object({ lists: v.array(ContactdbListSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbReservedFields = os
  .route({
    method: 'GET',
    path: '/contactdb/reserved_fields',
    tags: ['Contacts API - Custom Fields'],
    summary: 'Retrieve reserved fields',
    description:
      "**This endpoint allows you to list all fields that are reserved and can't be used for custom field names.**",
  })
  .output(
    v.partial(
      v.object({
        reserved_fields: v.array(v.partial(v.object({ name: v.string(), type: v.string() }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbSegments = os
  .route({
    method: 'GET',
    path: '/contactdb/segments',
    tags: ['Contacts API - Segments'],
    summary: 'Retrieve all segments',
    description: '**This endpoint allows you to retrieve all of your segments.**',
  })
  .output(v.object({ segments: v.array(ContactdbSegmentsSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactdbSegments = os
  .route({
    method: 'POST',
    path: '/contactdb/segments',
    tags: ['Contacts API - Segments'],
    summary: 'Create a Segment',
    description:
      '**This endpoint allows you to create a new segment.**\n\n\n  Valid operators for create and update depend on the type of the field for which you are searching.\n\n**Dates**\n- "eq", "ne", "lt" (before), "gt" (after)\n    - You may use MM/DD/YYYY for day granularity or an epoch for second granularity.\n- "empty", "not_empty"\n- "is within"\n    - You may use an [ISO 8601 date format](https://en.wikipedia.org/wiki/ISO_8601) or the # of days.\n\n**Text**\n- "contains"\n- "eq" (is/equals - matches the full field)\n- "ne" (is not/not equals - matches any field where the entire field is not the condition value)\n- "empty"\n- "not_empty"\n\n**Numbers**\n- "eq" (is/equals)\n- "lt" (is less than)\n- "gt" (is greater than)\n- "empty"\n- "not_empty"\n\n**Email Clicks and Opens**\n- "eq" (opened)\n- "ne" (not opened)\n\nAll field values must be a string.\n\n\nConditions using "eq" or "ne" for email clicks and opens should provide a "field" of either `clicks.campaign_identifier` or `opens.campaign_identifier`.\nThe condition value should be a string containing the id of a completed campaign.\n\n\nThe conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.\n\nThe first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or".',
  })
  .input(ContactdbSegmentsSchema)
  .output(ContactdbSegmentsWithIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbSegmentsSegmentId = os
  .route({
    method: 'GET',
    path: '/contactdb/segments/{segment_id}',
    tags: ['Contacts API - Segments'],
    summary: 'Retrieve a segment',
    description: '**This endpoint allows you to retrieve a single segment with the given ID.**',
  })
  .input(v.object({ segment_id: v.string() }))
  .output(ContactdbSegmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactdbSegmentsSegmentId = os
  .route({
    method: 'DELETE',
    path: '/contactdb/segments/{segment_id}',
    tags: ['Contacts API - Segments'],
    summary: 'Delete a segment',
    description:
      '**This endpoint allows you to delete a segment from your recipients database.**\n\nYou also have the option to delete all the contacts from your Marketing Campaigns recipient database who were in this segment.',
    successStatus: 204,
  })
  .input(
    v.object({
      segment_id: v.string(),
      delete_contacts: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.nullable(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactdbSegmentsSegmentId = os
  .route({
    method: 'PATCH',
    path: '/contactdb/segments/{segment_id}',
    tags: ['Contacts API - Segments'],
    summary: 'Update a segment',
    description: '**This endpoint allows you to update a segment.**',
  })
  .input(
    v.object({
      segment_id: v.string(),
      conditions: v.optional(
        v.pipe(
          v.array(ContactdbSegmentsConditionsSchema),
          v.description('The conditions by which this segment should be created.'),
        ),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description('The list ID you would like this segment to be built from.'),
        ),
      ),
      name: v.string(),
    }),
  )
  .output(ContactdbSegmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbSegmentsSegmentIdRecipients = os
  .route({
    method: 'GET',
    path: '/contactdb/segments/{segment_id}/recipients',
    tags: ['Contacts API - Segments'],
    summary: 'Retrieve recipients on a segment',
    description:
      '**This endpoint allows you to retrieve all of the recipients in a segment with the given ID.**',
  })
  .input(
    v.object({
      segment_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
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
  .output(v.object({ recipients: v.array(ContactdbRecipientSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactdbStatus = os
  .route({
    method: 'GET',
    path: '/contactdb/status',
    tags: ['Contacts API - Recipients'],
    summary: 'Get Recipient Upload Status',
    description:
      '**This endpoint allows you to check the upload status of a Marketing Campaigns recipient.**',
  })
  .output(
    v.partial(
      v.object({
        status: v.array(
          v.object({
            '': v.optional(v.string()),
            id: v.pipe(
              v.optional(v.string(), ''),
              v.description(
                'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
              ),
            ),
            value: v.pipe(
              v.optional(v.string(), ''),
              v.description(
                'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
              ),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
