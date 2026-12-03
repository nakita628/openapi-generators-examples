import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1GroupName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupName: z.string(),
      }),
    )
    .output(ErrorGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(ErrorGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectNameEvents: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectName: z.string(),
        groupId: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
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
    .output(ListEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1ProjectNameEvents: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectName: z.string(),
      }),
    )
    .output(DeleteEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectNameEventsReport: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectName: z.string(),
        context: ErrorContextSchema.meta({
          description: 'Optional. A description of the context in which the error occurred.',
        }).exactOptional(),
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
        serviceContext: ServiceContextSchema.meta({
          description: 'Required. The service context in which this error has occurred.',
        }).exactOptional(),
      }),
    )
    .output(ReportErrorEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectNameGroupStats: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectName: z.string(),
        alignment: z
          .enum([
            'ERROR_COUNT_ALIGNMENT_UNSPECIFIED',
            'ALIGNMENT_EQUAL_ROUNDED',
            'ALIGNMENT_EQUAL_AT_END',
          ])
          .exactOptional(),
        alignmentTime: z.string().exactOptional(),
        groupId: z.array(z.string()).exactOptional(),
        order: z
          .enum([
            'GROUP_ORDER_UNSPECIFIED',
            'COUNT_DESC',
            'LAST_SEEN_DESC',
            'CREATED_DESC',
            'AFFECTED_USERS_DESC',
          ])
          .exactOptional(),
        pageSize: z.int().exactOptional(),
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
    .output(ListGroupStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
