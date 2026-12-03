import { os } from '@orpc/server'
import * as v from 'valibot'
import { ContactRequestSchema, ContactSchema } from '../components'

export const getContacts = os
  .route({
    method: 'GET',
    path: '/contacts',
    tags: ['contacts'],
    description: 'List available contacts managed by the authorized account.',
    successDescription: 'List of: Contact',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
      managing_account: v.optional(v.string()),
      consuming_account: v.optional(v.string()),
      external_ref: v.optional(v.string()),
    }),
  )
  .output(v.array(ContactSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContacts = os
  .route({
    method: 'POST',
    path: '/contacts',
    tags: ['contacts'],
    description: 'Create a new contact.',
    successStatus: 201,
    successDescription: 'Contact',
  })
  .input(ContactRequestSchema)
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsId = os
  .route({
    method: 'GET',
    path: '/contacts/{id}',
    tags: ['contacts'],
    description: "Get a contact by it's id",
    successDescription: 'Contact',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsId = os
  .route({
    method: 'PUT',
    path: '/contacts/{id}',
    tags: ['contacts'],
    description: 'Update a contact',
    successDescription: 'Contact',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{id}',
    tags: ['contacts'],
    description:
      'Remove a contact.\n\nPlease note, that a contact can only be removed if\nit is not longer in use in a network service or config\nthrough a role assignment.',
    successDescription: 'Contact',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactsId = os
  .route({
    method: 'PATCH',
    path: '/contacts/{id}',
    tags: ['contacts'],
    description: 'Update parts of a contact',
    successDescription: 'Contact',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
