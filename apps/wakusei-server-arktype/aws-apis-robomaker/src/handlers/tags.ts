import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: 'Lists all tags on a AWS RoboMaker resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description:
      '<p>Adds or edits tags for a AWS RoboMaker resource.</p> <p>Each tag consists of a tag key and a tag value. Tag keys and tag values are both required, but tag values can be empty strings. </p> <p>For information about the rules that apply to tag keys and tag values, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/allocation-tag-restrictions.html">User-Defined Tag Restrictions</a> in the <i>AWS Billing and Cost Management User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
      tags: type({ '[string]': TagValueSchema }).describe(
        'A map that contains tag keys and tag values that are attached to the resource.',
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description:
      '<p>Removes the specified tags from the specified AWS RoboMaker resource.</p> <p>To remove a tag, specify the tag key. To change the tag value of an existing tag key, use <a href="https://docs.aws.amazon.com/robomaker/latest/dg/API_TagResource.html"> <code>TagResource</code> </a>. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
