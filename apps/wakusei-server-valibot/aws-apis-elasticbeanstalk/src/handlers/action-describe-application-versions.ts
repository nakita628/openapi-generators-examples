import { os } from '@orpc/server'
import * as v from 'valibot'
import { VersionLabelSchema } from '../components'

export const getActionDescribeApplicationVersions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeApplicationVersions',
    description: 'Retrieve a list of application versions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      VersionLabels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VersionLabelSchema),
        ),
      ),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeApplicationVersions'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeApplicationVersions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeApplicationVersions',
    description: 'Retrieve a list of application versions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DescribeApplicationVersions'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
