import { Schema } from 'effect'

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type EmptySchema = Schema.Schema.Type<typeof EmptySchema>

export const OutputConfigSchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The destination for writing trace data. Supported formats include: "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]"',
    }),
  ),
}).annotate({ description: 'OutputConfig contains a destination for writing trace data.' })

export type OutputConfigSchema = Schema.Schema.Type<typeof OutputConfigSchema>

export const TraceSinkSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The canonical sink resource name, unique within the project. Must be of the form: projects/[PROJECT_NUMBER]/traceSinks/[SINK_ID]. E.g.: `"projects/12345/traceSinks/my-project-trace-sink"`. Sink identifiers are limited to 256 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, and periods.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    OutputConfigSchema.annotate({ description: 'Required. The export destination.' }),
  ),
  writerIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A service account name for exporting the data. This field is set by sinks.create and sinks.update. The service account will need to be granted write access to the destination specified in the output configuration, see [Granting access for a resource](/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). To create tables and to write data, this account needs the `dataEditor` role. Read more about roles in the [BigQuery documentation](https://cloud.google.com/bigquery/docs/access-control). E.g.: "service-00000001@00000002.iam.gserviceaccount.com"',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Describes a sink used to export traces to a BigQuery dataset. The sink must be created within a project.',
})

export type TraceSinkSchema = Schema.Schema.Type<typeof TraceSinkSchema>

export const ListTraceSinksResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A paginated response where more pages might be available has `next_page_token` set. To get the next set of results, call the same method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  sinks: Schema.optionalKey(
    Schema.Array(TraceSinkSchema).annotate({ description: 'A list of sinks.' }),
  ),
}).annotate({ description: 'Result returned from `ListTraceSinks`.' })

export type ListTraceSinksResponseSchema = Schema.Schema.Type<typeof ListTraceSinksResponseSchema>
