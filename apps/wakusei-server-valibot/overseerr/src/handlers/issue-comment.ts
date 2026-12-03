import { os } from '@orpc/server'
import * as v from 'valibot'
import { IssueCommentSchema } from '../components'

export const getIssueCommentCommentId = os
  .route({
    method: 'GET',
    path: '/issueComment/{commentId}',
    tags: ['issue'],
    summary: 'Get issue comment',
    description: 'Returns a single issue comment in JSON format.\n',
    successDescription: 'Comment returned',
  })
  .input(v.object({ commentId: v.pipe(v.string(), v.metadata({ examples: [1] })) }))
  .output(IssueCommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssueCommentCommentId = os
  .route({
    method: 'PUT',
    path: '/issueComment/{commentId}',
    tags: ['issue'],
    summary: 'Update issue comment',
    description: 'Updates and returns a single issue comment in JSON format.\n',
    successDescription: 'Comment updated',
  })
  .input(
    v.object({
      commentId: v.pipe(v.string(), v.metadata({ examples: [1] })),
      message: v.optional(v.string()),
    }),
  )
  .output(IssueCommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssueCommentCommentId = os
  .route({
    method: 'DELETE',
    path: '/issueComment/{commentId}',
    tags: ['issue'],
    summary: 'Delete issue comment',
    description:
      'Deletes an issue comment. Only users with `MANAGE_ISSUES` or the user who created the comment can perform this action.\n',
    successStatus: 204,
    successDescription: 'Succesfully removed issue comment',
  })
  .input(v.object({ commentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
