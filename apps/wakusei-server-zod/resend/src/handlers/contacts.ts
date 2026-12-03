import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
    z.object({
      status: z.enum(['queued', 'in_progress', 'completed', 'failed']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .output(GetContactImportResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsId = os
  .route({
    method: 'GET',
    path: '/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Retrieve a single contact by ID or email',
  })
  .input(z.object({ id: z.string() }))
  .output(GetContactResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Remove an existing contact by ID or email',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      email: z
        .string()
        .meta({
          description: 'Email address of the contact.',
          examples: ['steve.wozniak@gmail.com'],
        })
        .exactOptional(),
      first_name: z
        .string()
        .meta({ description: 'First name of the contact.', examples: ['Steve'] })
        .exactOptional(),
      last_name: z
        .string()
        .meta({ description: 'Last name of the contact.', examples: ['Wozniak'] })
        .exactOptional(),
      unsubscribed: z
        .boolean()
        .meta({
          description:
            "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
          examples: [false],
        })
        .exactOptional(),
      properties: z
        .record(z.string(), z.union([z.string(), z.number(), z.boolean()]).nullable())
        .meta({ description: 'A map of custom property keys and values to update.' })
        .exactOptional(),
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
    z.object({
      contact_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
  .input(z.object({ contact_id: z.string(), segment_id: z.string() }))
  .output(AddContactToSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsContactIdSegmentsSegmentId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{contact_id}/segments/{segment_id}',
    tags: ['Contacts'],
    summary: 'Remove a contact from a segment',
  })
  .input(z.object({ contact_id: z.string(), segment_id: z.string() }))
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
    z.object({
      contact_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
    z.object({
      contact_id: z.string(),
      topics: z.array(
        z.object({
          id: z.string().meta({ description: 'The ID of the topic.' }).exactOptional(),
          subscription: z
            .enum(['opt_in', 'opt_out'])
            .meta({ description: 'The subscription status (opt_in or opt_out).' })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(UpdateContactTopicsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
