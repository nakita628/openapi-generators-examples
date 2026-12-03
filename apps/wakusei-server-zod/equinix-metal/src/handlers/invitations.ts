import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
