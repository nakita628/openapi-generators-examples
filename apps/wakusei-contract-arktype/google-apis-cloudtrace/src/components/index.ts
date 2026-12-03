import { type } from 'arktype'

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type EmptySchema = typeof EmptySchema.infer

export const OutputConfigSchema = type({
  'destination?': type('string').describe(
    'The destination for writing trace data. Supported formats include: "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]"',
  ),
}).describe('OutputConfig contains a destination for writing trace data.')

export type OutputConfigSchema = typeof OutputConfigSchema.infer

export const TraceSinkSchema = type({
  'name?': type('string').describe(
    'Required. The canonical sink resource name, unique within the project. Must be of the form: projects/[PROJECT_NUMBER]/traceSinks/[SINK_ID]. E.g.: `"projects/12345/traceSinks/my-project-trace-sink"`. Sink identifiers are limited to 256 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, and periods.',
  ),
  'outputConfig?': OutputConfigSchema.describe('Required. The export destination.'),
  'writerIdentity?': type('string').describe(
    'Output only. A service account name for exporting the data. This field is set by sinks.create and sinks.update. The service account will need to be granted write access to the destination specified in the output configuration, see [Granting access for a resource](/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). To create tables and to write data, this account needs the `dataEditor` role. Read more about roles in the [BigQuery documentation](https://cloud.google.com/bigquery/docs/access-control). E.g.: "service-00000001@00000002.iam.gserviceaccount.com"',
  ),
}).describe(
  'Describes a sink used to export traces to a BigQuery dataset. The sink must be created within a project.',
)

export type TraceSinkSchema = typeof TraceSinkSchema.infer

export const ListTraceSinksResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A paginated response where more pages might be available has `next_page_token` set. To get the next set of results, call the same method again using the value of `next_page_token` as `page_token`.',
  ),
  'sinks?': type(TraceSinkSchema).array().describe('A list of sinks.'),
}).describe('Result returned from `ListTraceSinks`.')

export type ListTraceSinksResponseSchema = typeof ListTraceSinksResponseSchema.infer
