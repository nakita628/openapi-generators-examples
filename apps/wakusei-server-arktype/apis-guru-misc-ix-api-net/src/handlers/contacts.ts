import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'managing_account?': type('string'),
      'consuming_account?': type('string'),
      'external_ref?': type('string'),
    }),
  )
  .output(type(ContactSchema).array())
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
  .input(type({ id: type('string').describe('') }))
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
  .input(type({ id: type('string').describe('') }))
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
  .input(type({ id: type('string').describe('') }))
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
  .input(type({ id: type('string').describe('') }))
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
