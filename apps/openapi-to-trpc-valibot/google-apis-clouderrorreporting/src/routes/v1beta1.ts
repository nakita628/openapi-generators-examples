import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupName: v.string(),
      }),
    )
    .output(ErrorGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        groupId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
            ),
          ),
        ),
        resolutionStatus: v.optional(
          v.pipe(
            v.picklist([
              'RESOLUTION_STATUS_UNSPECIFIED',
              'OPEN',
              'ACKNOWLEDGED',
              'RESOLVED',
              'MUTED',
            ]),
            v.description(
              "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
            ),
          ),
        ),
        trackingIssues: v.optional(
          v.pipe(v.array(TrackingIssueSchema), v.description('Associated tracking issues.')),
        ),
      }),
    )
    .output(ErrorGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectNameEvents: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectName: v.string(),
        groupId: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        'serviceFilter.resourceType': v.optional(v.string()),
        'serviceFilter.service': v.optional(v.string()),
        'serviceFilter.version': v.optional(v.string()),
        'timeRange.period': v.optional(
          v.picklist([
            'PERIOD_UNSPECIFIED',
            'PERIOD_1_HOUR',
            'PERIOD_6_HOURS',
            'PERIOD_1_DAY',
            'PERIOD_1_WEEK',
            'PERIOD_30_DAYS',
          ]),
        ),
      }),
    )
    .output(ListEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1ProjectNameEvents: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectName: v.string(),
      }),
    )
    .output(DeleteEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectNameEventsReport: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectName: v.string(),
        context: v.optional(
          v.pipe(
            ErrorContextSchema,
            v.description('Optional. A description of the context in which the error occurred.'),
          ),
        ),
        eventTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
            ),
          ),
        ),
        serviceContext: v.optional(
          v.pipe(
            ServiceContextSchema,
            v.description('Required. The service context in which this error has occurred.'),
          ),
        ),
      }),
    )
    .output(ReportErrorEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectNameGroupStats: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectName: v.string(),
        alignment: v.optional(
          v.picklist([
            'ERROR_COUNT_ALIGNMENT_UNSPECIFIED',
            'ALIGNMENT_EQUAL_ROUNDED',
            'ALIGNMENT_EQUAL_AT_END',
          ]),
        ),
        alignmentTime: v.optional(v.string()),
        groupId: v.optional(v.array(v.string())),
        order: v.optional(
          v.picklist([
            'GROUP_ORDER_UNSPECIFIED',
            'COUNT_DESC',
            'LAST_SEEN_DESC',
            'CREATED_DESC',
            'AFFECTED_USERS_DESC',
          ]),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        'serviceFilter.resourceType': v.optional(v.string()),
        'serviceFilter.service': v.optional(v.string()),
        'serviceFilter.version': v.optional(v.string()),
        'timeRange.period': v.optional(
          v.picklist([
            'PERIOD_UNSPECIFIED',
            'PERIOD_1_HOUR',
            'PERIOD_6_HOURS',
            'PERIOD_1_DAY',
            'PERIOD_1_WEEK',
            'PERIOD_30_DAYS',
          ]),
        ),
        timedCountDuration: v.optional(v.string()),
      }),
    )
    .output(ListGroupStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
