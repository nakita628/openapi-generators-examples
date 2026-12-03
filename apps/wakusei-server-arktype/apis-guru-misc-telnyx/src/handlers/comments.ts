import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter[comment_record_type]': type('string'),
      'filter[comment_record_id]': type('string'),
    }),
  )
  .output(type({ 'data?': type(CommentSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': type(CommentSchema).and(type({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsId = os
  .route({
    method: 'GET',
    path: '/comments/{id}',
    tags: ['Number Orders'],
    summary: 'Retrieve a comment',
    successDescription: 'A Comment Response',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': type(CommentSchema).and(type({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommentsIdRead = os
  .route({
    method: 'PATCH',
    path: '/comments/{id}/read',
    tags: ['Number Orders'],
    summary: 'Mark a comment as read',
    successDescription: 'A Comment Response',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': type(ReadCommentSchema).and(type({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
