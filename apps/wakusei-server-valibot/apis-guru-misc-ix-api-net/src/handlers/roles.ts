import { os } from '@orpc/server'
import * as v from 'valibot'
import { RoleSchema } from '../components'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['roles'],
    description: 'List all roles available.',
    successDescription: 'List of: A role for a contact',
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
      name: v.optional(v.string()),
      contact: v.optional(v.string()),
    }),
  )
  .output(v.array(RoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesId = os
  .route({
    method: 'GET',
    path: '/roles/{id}',
    tags: ['roles'],
    description: 'Get a single `Role`.',
    successDescription: 'A role for a contact',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')), name: v.optional(v.string()) }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
