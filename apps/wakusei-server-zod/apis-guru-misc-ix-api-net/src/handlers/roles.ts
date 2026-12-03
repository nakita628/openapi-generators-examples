import { os } from '@orpc/server'
import * as z from 'zod'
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
      name: z.string().exactOptional(),
      contact: z.string().exactOptional(),
    }),
  )
  .output(z.array(RoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesId = os
  .route({
    method: 'GET',
    path: '/roles/{id}',
    tags: ['roles'],
    description: 'Get a single `Role`.',
    successDescription: 'A role for a contact',
  })
  .input(z.object({ id: z.string().meta({ description: '' }), name: z.string().exactOptional() }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
