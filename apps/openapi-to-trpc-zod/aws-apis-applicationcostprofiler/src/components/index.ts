import * as z from 'zod'

export const ReportIdSchema = z
  .string()
  .regex(/^[0-9A-Za-z\.\-_]+$/)
  .min(1)
  .max(255)

export type ReportIdSchema = z.infer<typeof ReportIdSchema>

export const DeleteReportDefinitionResultSchema = z.object({
  reportId: z
    .intersection(
      ReportIdSchema,
      z.any().meta({ description: 'ID of the report that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteReportDefinitionResultSchema = z.infer<typeof DeleteReportDefinitionResultSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const ReportDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)

export type ReportDescriptionSchema = z.infer<typeof ReportDescriptionSchema>

export const ReportFrequencySchema = z.enum(['MONTHLY', 'DAILY', 'ALL'])

export type ReportFrequencySchema = z.infer<typeof ReportFrequencySchema>

export const FormatSchema = z.enum(['CSV', 'PARQUET'])

export type FormatSchema = z.infer<typeof FormatSchema>

export const S3BucketSchema = z
  .string()
  .regex(
    /(?=^.{3,63}$)(?!^(\d+\.)+\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])\.)*([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])$)/,
  )
  .min(3)
  .max(63)

export type S3BucketSchema = z.infer<typeof S3BucketSchema>

export const S3PrefixSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(512)

export type S3PrefixSchema = z.infer<typeof S3PrefixSchema>

export const S3LocationSchema = z
  .object({
    bucket: z.intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' })),
    prefix: z.intersection(
      S3PrefixSchema,
      z.any().meta({ description: 'Prefix for the location to write to.' }),
    ),
  })
  .meta({
    description:
      'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
  })

export type S3LocationSchema = z.infer<typeof S3LocationSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const GetReportDefinitionResultSchema = z.object({
  reportId: z.intersection(
    ReportIdSchema,
    z.any().meta({ description: 'ID of the report retrieved.' }),
  ),
  reportDescription: z.intersection(
    ReportDescriptionSchema,
    z.any().meta({ description: 'Description of the report.' }),
  ),
  reportFrequency: z.intersection(
    ReportFrequencySchema,
    z.any().meta({ description: 'Cadence used to generate the report.' }),
  ),
  format: z.intersection(
    FormatSchema,
    z.any().meta({ description: 'Format of the generated report.' }),
  ),
  destinationS3Location: z.intersection(
    S3LocationSchema,
    z
      .any()
      .meta({
        description:
          'Amazon Simple Storage Service (Amazon S3) location where the report is uploaded.',
      }),
  ),
  createdAt: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: 'Timestamp (milliseconds) when this report definition was created.' }),
  ),
  lastUpdated: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description: 'Timestamp (milliseconds) when this report definition was last updated.',
      }),
  ),
})

export type GetReportDefinitionResultSchema = z.infer<typeof GetReportDefinitionResultSchema>

export const ImportIdSchema = z
  .string()
  .regex(/[0-9A-Za-z\.\-_]*/)
  .min(1)
  .max(255)

export type ImportIdSchema = z.infer<typeof ImportIdSchema>

export const ImportApplicationUsageResultSchema = z.object({
  importId: z.intersection(
    ImportIdSchema,
    z.any().meta({ description: 'ID of the import request.' }),
  ),
})

export type ImportApplicationUsageResultSchema = z.infer<typeof ImportApplicationUsageResultSchema>

export const S3KeySchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(512)

export type S3KeySchema = z.infer<typeof S3KeySchema>

export const S3BucketRegionSchema = z.enum(['ap-east-1', 'me-south-1', 'eu-south-1', 'af-south-1'])

export type S3BucketRegionSchema = z.infer<typeof S3BucketRegionSchema>

export const ReportDefinitionSchema = z
  .object({
    reportId: z
      .intersection(ReportIdSchema, z.any().meta({ description: 'The ID of the report.' }))
      .exactOptional(),
    reportDescription: z
      .intersection(
        ReportDescriptionSchema,
        z.any().meta({ description: 'Description of the report' }),
      )
      .exactOptional(),
    reportFrequency: z
      .intersection(
        ReportFrequencySchema,
        z.any().meta({ description: 'The cadence at which the report is generated.' }),
      )
      .exactOptional(),
    format: z
      .intersection(
        FormatSchema,
        z.any().meta({ description: 'The format used for the generated reports.' }),
      )
      .exactOptional(),
    destinationS3Location: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'The location in Amazon Simple Storage Service (Amazon S3) the reports should be saved to.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'Timestamp (milliseconds) when this report definition was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'Timestamp (milliseconds) when this report definition was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a report in AWS Application Cost Profiler.' })

export type ReportDefinitionSchema = z.infer<typeof ReportDefinitionSchema>

export const ReportDefinitionListSchema = z.array(ReportDefinitionSchema)

export type ReportDefinitionListSchema = z.infer<typeof ReportDefinitionListSchema>

export const TokenSchema = z
  .string()
  .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .min(1)
  .max(102400)

export type TokenSchema = z.infer<typeof TokenSchema>

export const ListReportDefinitionsResultSchema = z.object({
  reportDefinitions: z
    .intersection(
      ReportDefinitionListSchema,
      z.any().meta({ description: 'The retrieved reports.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The value of the next token, if it exists. Null if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListReportDefinitionsResultSchema = z.infer<typeof ListReportDefinitionsResultSchema>

export const PutReportDefinitionResultSchema = z.object({
  reportId: z
    .intersection(ReportIdSchema, z.any().meta({ description: 'ID of the report.' }))
    .exactOptional(),
})

export type PutReportDefinitionResultSchema = z.infer<typeof PutReportDefinitionResultSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededExceptionSchema = z.infer<
  typeof ServiceQuotaExceededExceptionSchema
>

export const UpdateReportDefinitionResultSchema = z.object({
  reportId: z
    .intersection(ReportIdSchema, z.any().meta({ description: 'ID of the report.' }))
    .exactOptional(),
})

export type UpdateReportDefinitionResultSchema = z.infer<typeof UpdateReportDefinitionResultSchema>

export const DeleteReportDefinitionRequestSchema = z.object({})

export type DeleteReportDefinitionRequestSchema = z.infer<
  typeof DeleteReportDefinitionRequestSchema
>

export const GetReportDefinitionRequestSchema = z.object({})

export type GetReportDefinitionRequestSchema = z.infer<typeof GetReportDefinitionRequestSchema>

export const SourceS3LocationSchema = z
  .object({
    bucket: z.intersection(S3BucketSchema, z.any().meta({ description: 'Name of the bucket.' })),
    key: z.intersection(S3KeySchema, z.any().meta({ description: 'Key of the object.' })),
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
  })

export type SourceS3LocationSchema = z.infer<typeof SourceS3LocationSchema>

export const ImportApplicationUsageRequestSchema = z.object({
  sourceS3Location: z.intersection(
    SourceS3LocationSchema,
    z.any().meta({ description: 'Amazon S3 location to import application usage data from.' }),
  ),
})

export type ImportApplicationUsageRequestSchema = z.infer<
  typeof ImportApplicationUsageRequestSchema
>

export const IntegerSchema = z.int().min(1).max(100)

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const ListReportDefinitionsRequestSchema = z.object({})

export type ListReportDefinitionsRequestSchema = z.infer<typeof ListReportDefinitionsRequestSchema>

export const PutReportDefinitionRequestSchema = z.object({
  reportId: z.intersection(
    ReportIdSchema,
    z
      .any()
      .meta({
        description:
          'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
      }),
  ),
  reportDescription: z.intersection(
    ReportDescriptionSchema,
    z.any().meta({ description: 'Required. Description of the report.' }),
  ),
  reportFrequency: z.intersection(
    ReportFrequencySchema,
    z.any().meta({ description: 'Required. The cadence to generate the report.' }),
  ),
  format: z.intersection(
    FormatSchema,
    z.any().meta({ description: 'Required. The format to use for the generated report.' }),
  ),
  destinationS3Location: z.intersection(
    S3LocationSchema,
    z
      .any()
      .meta({
        description:
          'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
      }),
  ),
})

export type PutReportDefinitionRequestSchema = z.infer<typeof PutReportDefinitionRequestSchema>

export const UpdateReportDefinitionRequestSchema = z.object({
  reportDescription: z.intersection(
    ReportDescriptionSchema,
    z.any().meta({ description: 'Required. Description of the report.' }),
  ),
  reportFrequency: z.intersection(
    ReportFrequencySchema,
    z.any().meta({ description: 'Required. The cadence to generate the report.' }),
  ),
  format: z.intersection(
    FormatSchema,
    z.any().meta({ description: 'Required. The format to use for the generated report.' }),
  ),
  destinationS3Location: z.intersection(
    S3LocationSchema,
    z
      .any()
      .meta({
        description:
          'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
      }),
  ),
})

export type UpdateReportDefinitionRequestSchema = z.infer<
  typeof UpdateReportDefinitionRequestSchema
>
