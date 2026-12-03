import { os } from '@orpc/server'
import { type } from 'arktype'
import { InvitationListSchema, InvitationSchema, MembershipSchema } from '../components'

export const getInvitations = os
  .route({
    method: 'GET',
    path: '/invitations',
    tags: ['Users'],
    summary: 'Retrieve current user invitations',
    description: 'Returns all invitations in current user.',
    successDescription: 'ok',
  })
  .input(
    type({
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
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(InvitationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitationsId = os
  .route({
    method: 'GET',
    path: '/invitations/{id}',
    tags: ['Invitations'],
    summary: 'View an invitation',
    description:
      'Returns a single invitation. (It include the `invitable` to maintain backward compatibility but will be removed soon)',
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
  .output(InvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvitationsId = os
  .route({
    method: 'PUT',
    path: '/invitations/{id}',
    tags: ['Invitations'],
    summary: 'Accept an invitation',
    description: 'Accept an invitation.',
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

export const deleteInvitationsId = os
  .route({
    method: 'DELETE',
    path: '/invitations/{id}',
    tags: ['Invitations'],
    summary: 'Decline an invitation',
    description: 'Decline an invitation.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
