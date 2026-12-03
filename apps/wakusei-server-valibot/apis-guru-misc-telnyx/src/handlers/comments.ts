import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[comment_record_type]': v.pipe(
        v.string(),
        v.metadata({ examples: ['sub_number_order'] }),
      ),
      'filter[comment_record_id]': v.pipe(
        v.string(),
        v.metadata({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(CommentSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: v.intersect([CommentSchema, v.object({})]) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsId = os
  .route({
    method: 'GET',
    path: '/comments/{id}',
    tags: ['Number Orders'],
    summary: 'Retrieve a comment',
    successDescription: 'A Comment Response',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: v.intersect([CommentSchema, v.object({})]) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommentsIdRead = os
  .route({
    method: 'PATCH',
    path: '/comments/{id}/read',
    tags: ['Number Orders'],
    summary: 'Mark a comment as read',
    successDescription: 'A Comment Response',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: v.intersect([ReadCommentSchema, v.object({})]) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
