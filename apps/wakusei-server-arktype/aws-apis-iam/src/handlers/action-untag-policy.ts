import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagKeyTypeSchema } from '../components'

export const getActionUntagPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=UntagPolicy',
    description:
      'Removes the specified tags from the customer managed policy. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: type("'UntagPolicy'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUntagPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=UntagPolicy',
    description:
      'Removes the specified tags from the customer managed policy. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'UntagPolicy'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
