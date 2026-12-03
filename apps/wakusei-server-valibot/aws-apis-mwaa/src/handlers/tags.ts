import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ResourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
        v.minCodePoints(1),
        v.maxCodePoints(1224),
      ),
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
    v.object({
      ResourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
        v.minCodePoints(1),
        v.maxCodePoints(1224),
      ),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
        ),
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
    v.object({
      ResourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
        v.minCodePoints(1),
        v.maxCodePoints(1224),
      ),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
        v.minLength(0),
        v.maxLength(50),
      ),
    }),
  )
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
