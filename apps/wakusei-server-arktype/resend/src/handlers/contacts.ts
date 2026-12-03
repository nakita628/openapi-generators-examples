import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
    type({
      'status?': type("'queued' | 'in_progress' | 'completed' | 'failed'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
  .input(type({ id: type('string.uuid') }))
  .output(GetContactImportResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsId = os
  .route({
    method: 'GET',
    path: '/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Retrieve a single contact by ID or email',
  })
  .input(type({ id: type('string') }))
  .output(GetContactResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Remove an existing contact by ID or email',
  })
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'email?': type('string').describe('Email address of the contact.'),
      'first_name?': type('string').describe('First name of the contact.'),
      'last_name?': type('string').describe('Last name of the contact.'),
      'unsubscribed?': type('boolean').describe(
        "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
      ),
      'properties?': type({ '[string]': 'string | number | boolean | null' }).describe(
        'A map of custom property keys and values to update.',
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
    type({
      contact_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
  .input(type({ contact_id: type('string'), segment_id: type('string') }))
  .output(AddContactToSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsContactIdSegmentsSegmentId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{contact_id}/segments/{segment_id}',
    tags: ['Contacts'],
    summary: 'Remove a contact from a segment',
  })
  .input(type({ contact_id: type('string'), segment_id: type('string') }))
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
    type({
      contact_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
    type({
      contact_id: type('string'),
      topics: type(
        type({
          'id?': type('string').describe('The ID of the topic.'),
          'subscription?': type("'opt_in' | 'opt_out'").describe(
            'The subscription status (opt_in or opt_out).',
          ),
        }),
      ).array(),
    }),
  )
  .output(UpdateContactTopicsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
