import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEventsResponseSchema,
  ErrorContextSchema,
  ErrorGroupSchema,
  ListEventsResponseSchema,
  ListGroupStatsResponseSchema,
  ReportErrorEventResponseSchema,
  ServiceContextSchema,
  TrackingIssueSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1GroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          groupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
            }),
          ),
          resolutionStatus: Schema.optionalKey(
            Schema.Literals([
              'RESOLUTION_STATUS_UNSPECIFIED',
              'OPEN',
              'ACKNOWLEDGED',
              'RESOLVED',
              'MUTED',
            ]).annotate({
              description:
                "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
            }),
          ),
          trackingIssues: Schema.optionalKey(
            Schema.Array(TrackingIssueSchema).annotate({
              description: 'Associated tracking issues.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectNameEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectName: Schema.String,
          groupId: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          'serviceFilter.resourceType': Schema.optionalKey(Schema.String),
          'serviceFilter.service': Schema.optionalKey(Schema.String),
          'serviceFilter.version': Schema.optionalKey(Schema.String),
          'timeRange.period': Schema.optionalKey(
            Schema.Literals([
              'PERIOD_UNSPECIFIED',
              'PERIOD_1_HOUR',
              'PERIOD_6_HOURS',
              'PERIOD_1_DAY',
              'PERIOD_1_WEEK',
              'PERIOD_30_DAYS',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1ProjectNameEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteEventsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectNameEventsReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectName: Schema.String,
          context: Schema.optionalKey(
            ErrorContextSchema.annotate({
              description: 'Optional. A description of the context in which the error occurred.',
            }),
          ),
          eventTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
            }),
          ),
          serviceContext: Schema.optionalKey(
            ServiceContextSchema.annotate({
              description: 'Required. The service context in which this error has occurred.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportErrorEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectNameGroupStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectName: Schema.String,
          alignment: Schema.optionalKey(
            Schema.Literals([
              'ERROR_COUNT_ALIGNMENT_UNSPECIFIED',
              'ALIGNMENT_EQUAL_ROUNDED',
              'ALIGNMENT_EQUAL_AT_END',
            ]),
          ),
          alignmentTime: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.Array(Schema.String)),
          order: Schema.optionalKey(
            Schema.Literals([
              'GROUP_ORDER_UNSPECIFIED',
              'COUNT_DESC',
              'LAST_SEEN_DESC',
              'CREATED_DESC',
              'AFFECTED_USERS_DESC',
            ]),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          'serviceFilter.resourceType': Schema.optionalKey(Schema.String),
          'serviceFilter.service': Schema.optionalKey(Schema.String),
          'serviceFilter.version': Schema.optionalKey(Schema.String),
          'timeRange.period': Schema.optionalKey(
            Schema.Literals([
              'PERIOD_UNSPECIFIED',
              'PERIOD_1_HOUR',
              'PERIOD_6_HOURS',
              'PERIOD_1_DAY',
              'PERIOD_1_WEEK',
              'PERIOD_30_DAYS',
            ]),
          ),
          timedCountDuration: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGroupStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
