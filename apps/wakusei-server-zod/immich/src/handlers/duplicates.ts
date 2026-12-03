import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BulkIdResponseDtoSchema,
  BulkIdsDtoSchema,
  DuplicateResolveDtoSchema,
  DuplicateResponseDtoSchema,
} from '../components'

export const getDuplicates = os
  .route({
    method: 'GET',
    path: '/duplicates',
    tags: ['Duplicates'],
    summary: 'Retrieve duplicates',
    description: 'Retrieve a list of duplicate assets available to the authenticated user.',
  })
  .output(z.array(DuplicateResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDuplicates = os
  .route({
    method: 'DELETE',
    path: '/duplicates',
    tags: ['Duplicates'],
    summary: 'Delete duplicates',
    description: 'Delete multiple duplicate assets specified by their IDs.',
    successStatus: 204,
  })
  .input(BulkIdsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDuplicatesResolve = os
  .route({
    method: 'POST',
    path: '/duplicates/resolve',
    tags: ['Duplicates'],
    summary: 'Resolve duplicate groups',
    description:
      'Resolve duplicate groups by synchronizing metadata across assets and deleting/trashing duplicates.',
  })
  .input(DuplicateResolveDtoSchema)
  .output(z.array(BulkIdResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDuplicatesId = os
  .route({
    method: 'DELETE',
    path: '/duplicates/{id}',
    tags: ['Duplicates'],
    summary: 'Dismiss a duplicate group',
    description:
      'Dismiss a duplicate group by its ID, unlinking all assets in the group without deleting them.',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
