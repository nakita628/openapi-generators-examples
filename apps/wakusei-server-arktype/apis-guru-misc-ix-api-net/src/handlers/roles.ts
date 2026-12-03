import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'name?': type('string'),
      'contact?': type('string'),
    }),
  )
  .output(type(RoleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesId = os
  .route({
    method: 'GET',
    path: '/roles/{id}',
    tags: ['roles'],
    description: 'Get a single `Role`.',
    successDescription: 'A role for a contact',
  })
  .input(type({ id: type('string').describe(''), 'name?': type('string') }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
