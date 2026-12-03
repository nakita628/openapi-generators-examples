import { os } from '@orpc/server'
import { type } from 'arktype'
import { CommentSchema } from '../components'

export const postCommentsCreate = os
  .route({
    method: 'POST',
    path: '/comments.create',
    tags: ['Comments'],
    summary: 'Create a comment',
    description:
      'Add a comment or reply to a document, either `data` or `text` is required. Provide `anchorText` to create an inline comment attached to a specific text range in the document.',
  })
  .input(
    type({
      'id?': 'string.uuid',
      documentId: 'string.uuid',
      'parentCommentId?': 'string.uuid',
      'data?': type({}).describe('The body of the comment.'),
      'text?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('The body of the comment in markdown.'),
      'anchorText?': type('string').describe(
        "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
      ),
      'anchorPrefix?': type('string').describe(
        'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
      ),
      'anchorSuffix?': type('string').describe(
        'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
      ),
    }),
  )
  .output(type({ 'data?': CommentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
