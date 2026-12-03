import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeleteReportDefinitionResultSchema,
  GetReportDefinitionResultSchema,
  ListReportDefinitionsResultSchema,
  PutReportDefinitionResultSchema,
  S3BucketSchema,
  S3PrefixSchema,
  UpdateReportDefinitionResultSchema,
} from '../components'

export const getReportDefinitionReportId = os
  .route({
    method: 'GET',
    path: '/reportDefinition/{reportId}',
    description:
      'Retrieves the definition of a report already configured in AWS Application Cost Profiler.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      reportId: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z\.\-_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  )
  .output(GetReportDefinitionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReportDefinitionReportId = os
  .route({
    method: 'PUT',
    path: '/reportDefinition/{reportId}',
    description: 'Updates existing report in AWS Application Cost Profiler.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      reportId: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z\.\-_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      reportDescription: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Required. Description of the report.'),
      ),
      reportFrequency: v.pipe(
        v.picklist(['MONTHLY', 'DAILY', 'ALL']),
        v.description('Required. The cadence to generate the report.'),
      ),
      format: v.pipe(
        v.picklist(['CSV', 'PARQUET']),
        v.description('Required. The format to use for the generated report.'),
      ),
      destinationS3Location: v.pipe(
        v.partial(
          v.object({
            bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('Name of the S3 bucket.')),
            ]),
            prefix: v.intersect([
              S3PrefixSchema,
              v.pipe(v.any(), v.description('Prefix for the location to write to.')),
            ]),
          }),
        ),
        v.description(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
        ),
      ),
    }),
  )
  .output(UpdateReportDefinitionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportDefinitionReportId = os
  .route({
    method: 'DELETE',
    path: '/reportDefinition/{reportId}',
    description:
      'Deletes the specified report definition in AWS Application Cost Profiler. This stops the report from being generated.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      reportId: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z\.\-_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  )
  .output(DeleteReportDefinitionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportDefinition = os
  .route({
    method: 'GET',
    path: '/reportDefinition',
    description:
      '<p>Retrieves a list of all reports and their configurations for your AWS account.</p> <p>The maximum number of reports is one.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
          v.minCodePoints(1),
          v.maxCodePoints(102400),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
    }),
  )
  .output(ListReportDefinitionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportDefinition = os
  .route({
    method: 'POST',
    path: '/reportDefinition',
    description: 'Creates the report definition for a report in Application Cost Profiler.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      reportId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description(
          'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
        ),
      ),
      reportDescription: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Required. Description of the report.'),
      ),
      reportFrequency: v.pipe(
        v.picklist(['MONTHLY', 'DAILY', 'ALL']),
        v.description('Required. The cadence to generate the report.'),
      ),
      format: v.pipe(
        v.picklist(['CSV', 'PARQUET']),
        v.description('Required. The format to use for the generated report.'),
      ),
      destinationS3Location: v.pipe(
        v.partial(
          v.object({
            bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('Name of the S3 bucket.')),
            ]),
            prefix: v.intersect([
              S3PrefixSchema,
              v.pipe(v.any(), v.description('Prefix for the location to write to.')),
            ]),
          }),
        ),
        v.description(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
        ),
      ),
    }),
  )
  .output(PutReportDefinitionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
