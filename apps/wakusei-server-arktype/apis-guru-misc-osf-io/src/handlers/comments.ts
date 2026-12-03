import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCommentsCommentId = os
  .route({
    method: 'GET',
    path: '/comments/{comment_id}/',
    tags: ['Comments'],
    summary: 'Retrieve a comment',
    description:
      'Retrieves the details of a comment\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested comment, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(type({ comment_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommentsCommentId = os
  .route({
    method: 'PUT',
    path: '/comments/{comment_id}/',
    tags: ['Comments'],
    summary: 'Update a comment',
    description:
      'Updates the specified comment by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns JSON with a `data` key containing the new representation of the updated comment, if the request is successful.\n\nIf the request is unsuccessful, JSON with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(type({ comment_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/comments/{comment_id}/',
    tags: ['Comments'],
    summary: 'Delete a comment',
    description:
      'Deletes a comment. This action can be undone by setting deleted to False in a comment update request.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ comment_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
