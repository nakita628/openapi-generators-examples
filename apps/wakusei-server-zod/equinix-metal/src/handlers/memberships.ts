import { os } from '@orpc/server'
import * as z from 'zod'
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
      role: z.array(z.string()).exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
