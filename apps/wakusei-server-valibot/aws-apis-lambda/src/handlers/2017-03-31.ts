import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ARN: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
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
    v.object({
      ARN: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
      ),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('A list of tags to apply to the function.'),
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
    v.object({
      ARN: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
      ),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
