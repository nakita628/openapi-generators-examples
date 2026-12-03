import { os } from '@orpc/server'
import * as z from 'zod'
import { CommentSchema, PaginationMetaSchema, ReadCommentSchema } from '../components'

export const getComments = os
  .route({
    method: 'GET',
    path: '/comments',
    tags: ['Number Orders'],
    summary: 'Retrieve all comments',
    successDescription: 'An array of Comment Responses',
  })
  .input(
    z.object({
      'filter[comment_record_type]': z.string().meta({ examples: ['sub_number_order'] }),
      'filter[comment_record_id]': z
        .string()
        .meta({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
    }),
  )
  .output(
    z.object({
      data: z.array(CommentSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComments = os
  .route({
    method: 'POST',
    path: '/comments',
    tags: ['Number Orders'],
    summary: 'Create a comment',
    successDescription: 'A Comment Response',
  })
  .input(CommentSchema)
  .output(z.object({ data: z.intersection(CommentSchema, z.object({})).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsId = os
  .route({
    method: 'GET',
    path: '/comments/{id}',
    tags: ['Number Orders'],
    summary: 'Retrieve a comment',
    successDescription: 'A Comment Response',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: z.intersection(CommentSchema, z.object({})).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommentsIdRead = os
  .route({
    method: 'PATCH',
    path: '/comments/{id}/read',
    tags: ['Number Orders'],
    summary: 'Mark a comment as read',
    successDescription: 'A Comment Response',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: z.intersection(ReadCommentSchema, z.object({})).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
