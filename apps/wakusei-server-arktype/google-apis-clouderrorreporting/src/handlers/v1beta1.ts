import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getV1beta1GroupName = os
  .route({
    method: 'GET',
    path: '/v1beta1/{groupName}',
    tags: ['projects'],
    description: 'Get the specified group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ErrorGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1beta1Name = os
  .route({
    method: 'PUT',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Replace the data for the specified group. Fails if the group does not exist.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'groupId?': type('string').describe(
        'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
      ),
      'resolutionStatus?': type(
        "'RESOLUTION_STATUS_UNSPECIFIED' | 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED' | 'MUTED'",
      ).describe(
        "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
      ),
      'trackingIssues?': type(TrackingIssueSchema).array().describe('Associated tracking issues.'),
    }),
  )
  .output(ErrorGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ProjectNameEvents = os
  .route({
    method: 'GET',
    path: '/v1beta1/{projectName}/events',
    tags: ['projects'],
    description: 'Lists the specified events.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'groupId?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'serviceFilter.resourceType?': type('string'),
      'serviceFilter.service?': type('string'),
      'serviceFilter.version?': type('string'),
      'timeRange.period?': type(
        "'PERIOD_UNSPECIFIED' | 'PERIOD_1_HOUR' | 'PERIOD_6_HOURS' | 'PERIOD_1_DAY' | 'PERIOD_1_WEEK' | 'PERIOD_30_DAYS'",
      ),
    }),
  )
  .output(ListEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1ProjectNameEvents = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{projectName}/events',
    tags: ['projects'],
    description: 'Deletes all error events of a given project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DeleteEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectNameEventsReport = os
  .route({
    method: 'POST',
    path: '/v1beta1/{projectName}/events:report',
    tags: ['projects'],
    description:
      "Report an individual error event and record the event to a log. This endpoint accepts **either** an OAuth token, **or** an [API key](https://support.google.com/cloud/answer/6158862) for authentication. To use an API key, append it to the URL as the value of a `key` parameter. For example: `POST https://clouderrorreporting.googleapis.com/v1beta1/{projectName}/events:report?key=123ABC456` **Note:** [Error Reporting] (https://cloud.google.com/error-reporting) is a global service built on Cloud Logging and doesn't analyze logs stored in regional log buckets or logs routed to other Google Cloud projects.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'context?': ErrorContextSchema,
      'eventTime?': type('string').describe(
        'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
      ),
      'message?': type('string').describe(
        'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
      ),
      'serviceContext?': ServiceContextSchema,
    }),
  )
  .output(ReportErrorEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ProjectNameGroupStats = os
  .route({
    method: 'GET',
    path: '/v1beta1/{projectName}/groupStats',
    tags: ['projects'],
    description: 'Lists the specified groups.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'alignment?': type(
        "'ERROR_COUNT_ALIGNMENT_UNSPECIFIED' | 'ALIGNMENT_EQUAL_ROUNDED' | 'ALIGNMENT_EQUAL_AT_END'",
      ),
      'alignmentTime?': type('string'),
      'groupId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order?': type(
        "'GROUP_ORDER_UNSPECIFIED' | 'COUNT_DESC' | 'LAST_SEEN_DESC' | 'CREATED_DESC' | 'AFFECTED_USERS_DESC'",
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'serviceFilter.resourceType?': type('string'),
      'serviceFilter.service?': type('string'),
      'serviceFilter.version?': type('string'),
      'timeRange.period?': type(
        "'PERIOD_UNSPECIFIED' | 'PERIOD_1_HOUR' | 'PERIOD_6_HOURS' | 'PERIOD_1_DAY' | 'PERIOD_1_WEEK' | 'PERIOD_30_DAYS'",
      ),
      'timedCountDuration?': type('string'),
    }),
  )
  .output(ListGroupStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
