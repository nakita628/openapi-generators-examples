import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsResponseSchema, TagKeySchema, TagValueSchema } from '../components'

export const get20170331TagsARN = os
  .route({
    method: 'GET',
    path: '/2017-03-31/tags/{ARN}',
    description:
      'Returns a function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a>. You can also view tags with <a>GetFunction</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      ARN: type('string').and(
        /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
      ),
    }),
  )
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20170331TagsARN = os
  .route({
    method: 'POST',
    path: '/2017-03-31/tags/{ARN}',
    description:
      'Adds <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to a function.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      ARN: type('string').and(
        /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
      ),
      Tags: type({ '[string]': TagValueSchema }).describe(
        'A list of tags to apply to the function.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20170331TagsARNTagKeys = os
  .route({
    method: 'DELETE',
    path: '/2017-03-31/tags/{ARN}#tagKeys',
    description:
      'Removes <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> from a function.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      ARN: type('string').and(
        /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
      ),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
