import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsOutputSchema, TagValueSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}/',
    description:
      '<p>Returns a list of key-value pairs assigned to a target recovery point, backup plan, or backup vault.</p> <p> <code>ListTags</code> only works for resource types that support full Backup management of their backups. Those resource types are listed in the "Full Backup management" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string'),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description:
      'Assigns a set of key-value pairs to a recovery point, backup plan, or backup vault identified by an Amazon Resource Name (ARN).',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string'),
      Tags: type({ '[string]': TagValueSchema }).describe(
        'Key-value pairs that are used to help organize your resources. You can assign your own metadata to the resources you create. For clarity, this is the structure to assign tags: <code>[{"Key":"string","Value":"string"}]</code>.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
