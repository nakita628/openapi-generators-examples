import { os } from '@orpc/server'
import { type } from 'arktype'
import { MembershipSchema } from '../components'

export const getMembershipsId = os
  .route({
    method: 'GET',
    path: '/memberships/{id}',
    tags: ['Memberships'],
    summary: 'Retrieve a membership',
    description: 'Returns a single membership.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(MembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembershipsId = os
  .route({
    method: 'PUT',
    path: '/memberships/{id}',
    tags: ['Memberships'],
    summary: 'Update the membership',
    description: 'Updates the membership.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'role?': type('string[]'),
    }),
  )
  .output(MembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembershipsId = os
  .route({
    method: 'DELETE',
    path: '/memberships/{id}',
    tags: ['Memberships'],
    summary: 'Delete the membership',
    description: 'Deletes the membership.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
