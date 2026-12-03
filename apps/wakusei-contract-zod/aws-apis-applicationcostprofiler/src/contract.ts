import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DeleteReportDefinitionResultSchema,
  GetReportDefinitionResultSchema,
  ImportApplicationUsageResultSchema,
  ListReportDefinitionsResultSchema,
  PutReportDefinitionResultSchema,
  S3BucketRegionSchema,
  S3BucketSchema,
  S3KeySchema,
  S3PrefixSchema,
  UpdateReportDefinitionResultSchema,
} from './components'

export const contract = {
  getReportDefinitionReportId: oc
    .route({
      method: 'GET',
      path: '/reportDefinition/{reportId}',
      description:
        'Retrieves the definition of a report already configured in AWS Application Cost Profiler.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetReportDefinitionResultSchema),
  putReportDefinitionReportId: oc
    .route({
      method: 'PUT',
      path: '/reportDefinition/{reportId}',
      description: 'Updates existing report in AWS Application Cost Profiler.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255),
        reportDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .meta({ description: 'Required. Description of the report.' }),
        reportFrequency: z
          .enum(['MONTHLY', 'DAILY', 'ALL'])
          .meta({ description: 'Required. The cadence to generate the report.' }),
        format: z
          .enum(['CSV', 'PARQUET'])
          .meta({ description: 'Required. The format to use for the generated report.' }),
        destinationS3Location: z
          .object({
            bucket: z
              .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
              .exactOptional(),
            prefix: z
              .intersection(
                S3PrefixSchema,
                z.any().meta({ description: 'Prefix for the location to write to.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          }),
      }),
    )
    .output(UpdateReportDefinitionResultSchema),
  deleteReportDefinitionReportId: oc
    .route({
      method: 'DELETE',
      path: '/reportDefinition/{reportId}',
      description:
        'Deletes the specified report definition in AWS Application Cost Profiler. This stops the report from being generated.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DeleteReportDefinitionResultSchema),
  postImportApplicationUsage: oc
    .route({
      method: 'POST',
      path: '/importApplicationUsage',
      description:
        '<p>Ingests application usage data from Amazon Simple Storage Service (Amazon S3).</p> <p>The data must already exist in the S3 location. As part of the action, AWS Application Cost Profiler copies the object from your S3 bucket to an S3 bucket owned by Amazon for processing asynchronously.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceS3Location: z
          .object({
            bucket: z
              .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the bucket.' }))
              .exactOptional(),
            key: z
              .intersection(S3KeySchema, z.any().meta({ description: 'Key of the object.' }))
              .exactOptional(),
            region: z
              .intersection(
                S3BucketRegionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
          }),
      }),
    )
    .output(ImportApplicationUsageResultSchema),
  getReportDefinition: oc
    .route({
      method: 'GET',
      path: '/reportDefinition',
      description:
        '<p>Retrieves a list of all reports and their configurations for your AWS account.</p> <p>The maximum number of reports is one.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .min(1)
          .max(102400)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(ListReportDefinitionsResultSchema),
  postReportDefinition: oc
    .route({
      method: 'POST',
      path: '/reportDefinition',
      description: 'Creates the report definition for a report in Application Cost Profiler.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255)
          .meta({
            description:
              'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
          }),
        reportDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .meta({ description: 'Required. Description of the report.' }),
        reportFrequency: z
          .enum(['MONTHLY', 'DAILY', 'ALL'])
          .meta({ description: 'Required. The cadence to generate the report.' }),
        format: z
          .enum(['CSV', 'PARQUET'])
          .meta({ description: 'Required. The format to use for the generated report.' }),
        destinationS3Location: z
          .object({
            bucket: z
              .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
              .exactOptional(),
            prefix: z
              .intersection(
                S3PrefixSchema,
                z.any().meta({ description: 'Prefix for the location to write to.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          }),
      }),
    )
    .output(PutReportDefinitionResultSchema),
}
