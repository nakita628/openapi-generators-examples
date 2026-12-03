import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddContactToSegmentResponseSuccessSchema,
  CreateContactImportResponseSuccessSchema,
  CreateContactOptionsSchema,
  CreateContactResponseSuccessSchema,
  GetContactImportResponseSuccessSchema,
  GetContactResponseSuccessSchema,
  GetContactTopicsResponseSuccessSchema,
  ListContactImportsResponseSuccessSchema,
  ListContactSegmentsResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  RemoveContactFromSegmentResponseSuccessSchema,
  RemoveContactResponseSuccessSchema,
  UpdateContactResponseSuccessSchema,
  UpdateContactTopicsResponseSuccessSchema,
} from '../components'

export const getContacts = os
  .route({
    method: 'GET',
    path: '/contacts',
    tags: ['Contacts'],
    summary: 'Retrieve a list of contacts',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListContactsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContacts = os
  .route({
    method: 'POST',
    path: '/contacts',
    tags: ['Contacts'],
    summary: 'Create a new contact',
    successStatus: 201,
  })
  .input(CreateContactOptionsSchema)
  .output(CreateContactResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsImports = os
  .route({
    method: 'GET',
    path: '/contacts/imports',
    tags: ['Contacts'],
    summary: 'Retrieve a list of contact imports',
  })
  .input(
    v.object({
      status: v.optional(v.picklist(['queued', 'in_progress', 'completed', 'failed'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListContactImportsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsImports = os
  .route({
    method: 'POST',
    path: '/contacts/imports',
    tags: ['Contacts'],
    summary: 'Create a contact import',
    successStatus: 201,
  })
  .output(CreateContactImportResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsImportsId = os
  .route({
    method: 'GET',
    path: '/contacts/imports/{id}',
    tags: ['Contacts'],
    summary: 'Retrieve a single contact import',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(GetContactImportResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsId = os
  .route({
    method: 'GET',
    path: '/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Retrieve a single contact by ID or email',
  })
  .input(v.object({ id: v.string() }))
  .output(GetContactResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Remove an existing contact by ID or email',
  })
  .input(v.object({ id: v.string() }))
  .output(RemoveContactResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactsId = os
  .route({
    method: 'PATCH',
    path: '/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Update a single contact by ID or email',
  })
  .input(
    v.object({
      id: v.string(),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('Email address of the contact.'),
          v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
        ),
      ),
      first_name: v.optional(
        v.pipe(
          v.string(),
          v.description('First name of the contact.'),
          v.metadata({ examples: ['Steve'] }),
        ),
      ),
      last_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Last name of the contact.'),
          v.metadata({ examples: ['Wozniak'] }),
        ),
      ),
      unsubscribed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      properties: v.optional(
        v.pipe(
          v.record(v.string(), v.nullable(v.union([v.string(), v.number(), v.boolean()]))),
          v.description('A map of custom property keys and values to update.'),
        ),
      ),
    }),
  )
  .output(UpdateContactResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIdSegments = os
  .route({
    method: 'GET',
    path: '/contacts/{contact_id}/segments',
    tags: ['Contacts'],
    summary: 'Retrieve a list of segments for a contact',
  })
  .input(
    v.object({
      contact_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListContactSegmentsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIdSegmentsSegmentId = os
  .route({
    method: 'POST',
    path: '/contacts/{contact_id}/segments/{segment_id}',
    tags: ['Contacts'],
    summary: 'Add a contact to a segment',
  })
  .input(v.object({ contact_id: v.string(), segment_id: v.string() }))
  .output(AddContactToSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsContactIdSegmentsSegmentId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{contact_id}/segments/{segment_id}',
    tags: ['Contacts'],
    summary: 'Remove a contact from a segment',
  })
  .input(v.object({ contact_id: v.string(), segment_id: v.string() }))
  .output(RemoveContactFromSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIdTopics = os
  .route({
    method: 'GET',
    path: '/contacts/{contact_id}/topics',
    tags: ['Contacts'],
    summary: 'Retrieve topics for a contact',
  })
  .input(
    v.object({
      contact_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(GetContactTopicsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactsContactIdTopics = os
  .route({
    method: 'PATCH',
    path: '/contacts/{contact_id}/topics',
    tags: ['Contacts'],
    summary: 'Update topics for a contact',
  })
  .input(
    v.object({
      contact_id: v.string(),
      topics: v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('The ID of the topic.')),
            subscription: v.pipe(
              v.picklist(['opt_in', 'opt_out']),
              v.description('The subscription status (opt_in or opt_out).'),
            ),
          }),
        ),
      ),
    }),
  )
  .output(UpdateContactTopicsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
