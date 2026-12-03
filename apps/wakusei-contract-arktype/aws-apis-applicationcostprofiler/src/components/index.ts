import { type } from 'arktype'

export const ReportIdSchema = type('string')
  .and(/^[0-9A-Za-z\.\-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ReportIdSchema = typeof ReportIdSchema.infer

export const DeleteReportDefinitionResultSchema = type({
  'reportId?': type(ReportIdSchema).and(
    type('unknown').describe('ID of the report that was deleted.'),
  ),
})

export type DeleteReportDefinitionResultSchema = typeof DeleteReportDefinitionResultSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerExceptionSchema = typeof InternalServerExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationExceptionSchema = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const ReportDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ReportDescriptionSchema = typeof ReportDescriptionSchema.infer

export const ReportFrequencySchema = type("'MONTHLY' | 'DAILY' | 'ALL'")

export type ReportFrequencySchema = typeof ReportFrequencySchema.infer

export const FormatSchema = type("'CSV' | 'PARQUET'")

export type FormatSchema = typeof FormatSchema.infer

export const S3BucketSchema = type('string')
  .and(
    /(?=^.{3,63}$)(?!^(\d+\.)+\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])\.)*([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])$)/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketSchema = typeof S3BucketSchema.infer

export const S3PrefixSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type S3PrefixSchema = typeof S3PrefixSchema.infer

export const S3LocationSchema = type({
  bucket: type(S3BucketSchema).and(type('unknown').describe('Name of the S3 bucket.')),
  prefix: type(S3PrefixSchema).and(
    type('unknown').describe('Prefix for the location to write to.'),
  ),
}).describe(
  'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
)

export type S3LocationSchema = typeof S3LocationSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const GetReportDefinitionResultSchema = type({
  reportId: type(ReportIdSchema).and(type('unknown').describe('ID of the report retrieved.')),
  reportDescription: type(ReportDescriptionSchema).and(
    type('unknown').describe('Description of the report.'),
  ),
  reportFrequency: type(ReportFrequencySchema).and(
    type('unknown').describe('Cadence used to generate the report.'),
  ),
  format: type(FormatSchema).and(type('unknown').describe('Format of the generated report.')),
  destinationS3Location: type(S3LocationSchema).and(
    type('unknown').describe(
      'Amazon Simple Storage Service (Amazon S3) location where the report is uploaded.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('Timestamp (milliseconds) when this report definition was created.'),
  ),
  lastUpdated: type(TimestampSchema).and(
    type('unknown').describe(
      'Timestamp (milliseconds) when this report definition was last updated.',
    ),
  ),
})

export type GetReportDefinitionResultSchema = typeof GetReportDefinitionResultSchema.infer

export const ImportIdSchema = type('string')
  .and(/[0-9A-Za-z\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ImportIdSchema = typeof ImportIdSchema.infer

export const ImportApplicationUsageResultSchema = type({
  importId: type(ImportIdSchema).and(type('unknown').describe('ID of the import request.')),
})

export type ImportApplicationUsageResultSchema = typeof ImportApplicationUsageResultSchema.infer

export const S3KeySchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type S3KeySchema = typeof S3KeySchema.infer

export const S3BucketRegionSchema = type("'ap-east-1' | 'me-south-1' | 'eu-south-1' | 'af-south-1'")

export type S3BucketRegionSchema = typeof S3BucketRegionSchema.infer

export const ReportDefinitionSchema = type({
  'reportId?': type(ReportIdSchema).and(type('unknown').describe('The ID of the report.')),
  'reportDescription?': type(ReportDescriptionSchema).and(
    type('unknown').describe('Description of the report'),
  ),
  'reportFrequency?': type(ReportFrequencySchema).and(
    type('unknown').describe('The cadence at which the report is generated.'),
  ),
  'format?': type(FormatSchema).and(
    type('unknown').describe('The format used for the generated reports.'),
  ),
  'destinationS3Location?': type(S3LocationSchema).and(
    type('unknown').describe(
      'The location in Amazon Simple Storage Service (Amazon S3) the reports should be saved to.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('Timestamp (milliseconds) when this report definition was created.'),
  ),
  'lastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'Timestamp (milliseconds) when this report definition was last updated.',
    ),
  ),
}).describe('The configuration of a report in AWS Application Cost Profiler.')

export type ReportDefinitionSchema = typeof ReportDefinitionSchema.infer

export const ReportDefinitionListSchema = type(ReportDefinitionSchema).array()

export type ReportDefinitionListSchema = typeof ReportDefinitionListSchema.infer

export const TokenSchema = type('string')
  .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'))

export type TokenSchema = typeof TokenSchema.infer

export const ListReportDefinitionsResultSchema = type({
  'reportDefinitions?': type(ReportDefinitionListSchema).and(
    type('unknown').describe('The retrieved reports.'),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The value of the next token, if it exists. Null if there are no more results.',
    ),
  ),
})

export type ListReportDefinitionsResultSchema = typeof ListReportDefinitionsResultSchema.infer

export const PutReportDefinitionResultSchema = type({
  'reportId?': type(ReportIdSchema).and(type('unknown').describe('ID of the report.')),
})

export type PutReportDefinitionResultSchema = typeof PutReportDefinitionResultSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededExceptionSchema = typeof ServiceQuotaExceededExceptionSchema.infer

export const UpdateReportDefinitionResultSchema = type({
  'reportId?': type(ReportIdSchema).and(type('unknown').describe('ID of the report.')),
})

export type UpdateReportDefinitionResultSchema = typeof UpdateReportDefinitionResultSchema.infer

export const DeleteReportDefinitionRequestSchema = type({})

export type DeleteReportDefinitionRequestSchema = typeof DeleteReportDefinitionRequestSchema.infer

export const GetReportDefinitionRequestSchema = type({})

export type GetReportDefinitionRequestSchema = typeof GetReportDefinitionRequestSchema.infer

export const SourceS3LocationSchema = type({
  bucket: type(S3BucketSchema).and(type('unknown').describe('Name of the bucket.')),
  key: type(S3KeySchema).and(type('unknown').describe('Key of the object.')),
  'region?': type(S3BucketRegionSchema).and(
    type('unknown').describe(
      'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
    ),
  ),
}).describe(
  'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
)

export type SourceS3LocationSchema = typeof SourceS3LocationSchema.infer

export const ImportApplicationUsageRequestSchema = type({
  sourceS3Location: type(SourceS3LocationSchema).and(
    type('unknown').describe('Amazon S3 location to import application usage data from.'),
  ),
})

export type ImportApplicationUsageRequestSchema = typeof ImportApplicationUsageRequestSchema.infer

export const IntegerSchema = type('number.integer >= 1 & number.integer <= 100')

export type IntegerSchema = typeof IntegerSchema.infer

export const ListReportDefinitionsRequestSchema = type({})

export type ListReportDefinitionsRequestSchema = typeof ListReportDefinitionsRequestSchema.infer

export const PutReportDefinitionRequestSchema = type({
  reportId: type(ReportIdSchema).and(
    type('unknown').describe(
      'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
    ),
  ),
  reportDescription: type(ReportDescriptionSchema).and(
    type('unknown').describe('Required. Description of the report.'),
  ),
  reportFrequency: type(ReportFrequencySchema).and(
    type('unknown').describe('Required. The cadence to generate the report.'),
  ),
  format: type(FormatSchema).and(
    type('unknown').describe('Required. The format to use for the generated report.'),
  ),
  destinationS3Location: type(S3LocationSchema).and(
    type('unknown').describe(
      'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
    ),
  ),
})

export type PutReportDefinitionRequestSchema = typeof PutReportDefinitionRequestSchema.infer

export const UpdateReportDefinitionRequestSchema = type({
  reportDescription: type(ReportDescriptionSchema).and(
    type('unknown').describe('Required. Description of the report.'),
  ),
  reportFrequency: type(ReportFrequencySchema).and(
    type('unknown').describe('Required. The cadence to generate the report.'),
  ),
  format: type(FormatSchema).and(
    type('unknown').describe('Required. The format to use for the generated report.'),
  ),
  destinationS3Location: type(S3LocationSchema).and(
    type('unknown').describe(
      'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
    ),
  ),
})

export type UpdateReportDefinitionRequestSchema = typeof UpdateReportDefinitionRequestSchema.infer
