import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
      managing_account: z.string().exactOptional(),
      consuming_account: z.string().exactOptional(),
      external_ref: z.string().exactOptional(),
    }),
  )
  .output(z.array(ContactSchema))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
