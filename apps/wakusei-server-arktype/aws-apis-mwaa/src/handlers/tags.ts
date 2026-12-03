import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceOutputSchema,
  TagKeySchema,
  TagResourceOutputSchema,
  TagValueSchema,
  UntagResourceOutputSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{ResourceArn}',
    description:
      'Lists the key-value tag pairs associated to the Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, <code>"Environment": "Staging"</code>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string')
        .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{ResourceArn}',
    description:
      'Associates key-value tag pairs to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string')
        .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
      ),
    }),
  )
  .output(TagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{ResourceArn}#tagKeys',
    description:
      'Removes key-value tag pairs associated to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, <code>"Environment": "Staging"</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string')
        .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
    }),
  )
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
