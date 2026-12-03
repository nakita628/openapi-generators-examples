import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DeleteEventsResponseSchema,
  ErrorContextSchema,
  ErrorGroupSchema,
  ListEventsResponseSchema,
  ListGroupStatsResponseSchema,
  ReportErrorEventResponseSchema,
  ServiceContextSchema,
  TrackingIssueSchema,
} from './components'

export const contract = {
  getV1beta1GroupName: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{groupName}',
      tags: ['projects'],
      description: 'Get the specified group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ErrorGroupSchema),
  putV1beta1Name: oc
    .route({
      method: 'PUT',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Replace the data for the specified group. Fails if the group does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupId: z
          .string()
          .meta({
            description:
              'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
          })
          .exactOptional(),
        resolutionStatus: z
          .enum(['RESOLUTION_STATUS_UNSPECIFIED', 'OPEN', 'ACKNOWLEDGED', 'RESOLVED', 'MUTED'])
          .meta({
            description:
              "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
          })
          .exactOptional(),
        trackingIssues: z
          .array(TrackingIssueSchema)
          .meta({ description: 'Associated tracking issues.' })
          .exactOptional(),
      }),
    )
    .output(ErrorGroupSchema),
  getV1beta1ProjectNameEvents: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{projectName}/events',
      tags: ['projects'],
      description: 'Lists the specified events.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        'serviceFilter.resourceType': z.string().exactOptional(),
        'serviceFilter.service': z.string().exactOptional(),
        'serviceFilter.version': z.string().exactOptional(),
        'timeRange.period': z
          .enum([
            'PERIOD_UNSPECIFIED',
            'PERIOD_1_HOUR',
            'PERIOD_6_HOURS',
            'PERIOD_1_DAY',
            'PERIOD_1_WEEK',
            'PERIOD_30_DAYS',
          ])
          .exactOptional(),
      }),
    )
    .output(ListEventsResponseSchema),
  deleteV1beta1ProjectNameEvents: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{projectName}/events',
      tags: ['projects'],
      description: 'Deletes all error events of a given project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DeleteEventsResponseSchema),
  postV1beta1ProjectNameEventsReport: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{projectName}/events:report',
      tags: ['projects'],
      description:
        "Report an individual error event and record the event to a log. This endpoint accepts **either** an OAuth token, **or** an [API key](https://support.google.com/cloud/answer/6158862) for authentication. To use an API key, append it to the URL as the value of a `key` parameter. For example: `POST https://clouderrorreporting.googleapis.com/v1beta1/{projectName}/events:report?key=123ABC456` **Note:** [Error Reporting] (https://cloud.google.com/error-reporting) is a global service built on Cloud Logging and doesn't analyze logs stored in regional log buckets or logs routed to other Google Cloud projects.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        context: ErrorContextSchema.exactOptional(),
        eventTime: z
          .string()
          .meta({
            description:
              'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
          })
          .exactOptional(),
        serviceContext: ServiceContextSchema.exactOptional(),
      }),
    )
    .output(ReportErrorEventResponseSchema),
  getV1beta1ProjectNameGroupStats: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{projectName}/groupStats',
      tags: ['projects'],
      description: 'Lists the specified groups.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        alignment: z
          .enum([
            'ERROR_COUNT_ALIGNMENT_UNSPECIFIED',
            'ALIGNMENT_EQUAL_ROUNDED',
            'ALIGNMENT_EQUAL_AT_END',
          ])
          .exactOptional(),
        alignmentTime: z.string().exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order: z
          .enum([
            'GROUP_ORDER_UNSPECIFIED',
            'COUNT_DESC',
            'LAST_SEEN_DESC',
            'CREATED_DESC',
            'AFFECTED_USERS_DESC',
          ])
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        'serviceFilter.resourceType': z.string().exactOptional(),
        'serviceFilter.service': z.string().exactOptional(),
        'serviceFilter.version': z.string().exactOptional(),
        'timeRange.period': z
          .enum([
            'PERIOD_UNSPECIFIED',
            'PERIOD_1_HOUR',
            'PERIOD_6_HOURS',
            'PERIOD_1_DAY',
            'PERIOD_1_WEEK',
            'PERIOD_30_DAYS',
          ])
          .exactOptional(),
        timedCountDuration: z.string().exactOptional(),
      }),
    )
    .output(ListGroupStatsResponseSchema),
}
