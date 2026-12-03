import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BreadcrumbSchema,
  CreateBulkMessageResultSchema,
  CreateDeploymentResultSchema,
  CreateDeploymentSchema,
  CreateLogResultSchema,
  CreateLogSchema,
  CreateMessageResultSchema,
  CreateMessageSchema,
  DeploymentSchema,
  ItemSchema,
  LogSchema,
  MessageSchema,
  MessagesResultSchema,
  UptimeCheckSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3Deployments: t.procedure.output(z.array(DeploymentSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3Deployments: t.procedure
    .input(CreateDeploymentSchema)
    .output(CreateDeploymentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DeploymentsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3DeploymentsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3HeartbeatsLogIdId: t.procedure
    .input(
      z.object({
        id: z.string(),
        logId: z.string(),
        application: z
          .string()
          .max(256)
          .meta({
            description:
              'Optional string to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log.\r\nIf not set, the application name "Heartbeats" will be set on all log messages generated from this heartbeat.',
          })
          .exactOptional(),
        reason: z
          .string()
          .max(8192)
          .meta({
            description:
              'If result is "Degraded" or "Unhealthy" you can use this property to specify why.',
          })
          .exactOptional(),
        result: z
          .string()
          .max(9)
          .meta({
            description:
              'The result of this heartbeat. Can be "Healthy, "Degraded", or "Unhealthy". Defaults to "Healthy"',
          })
          .exactOptional(),
        took: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Optional long for specifying how many milliseconds it took to execute the task resulting in this heartbeat. This can be used to get a better overview\r\nof how long a scheduled task or service is running or to figure out if the grace period should be increased.',
          })
          .exactOptional(),
        version: z
          .string()
          .max(256)
          .meta({
            description:
              'Optional string to identify which version of your application logged this message. If not specified, any errors, warnings, or information messages will get\r\nthe newest version number created through deployment tracking as with normal log messages.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Logs: t.procedure.output(z.array(LogSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3Logs: t.procedure
    .input(CreateLogSchema)
    .output(CreateLogResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsIdDiagnose: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3LogsIdDisable: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3LogsIdEnable: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3MessagesLogId: t.procedure
    .input(
      z.object({
        logId: z.string(),
        pageIndex: z.int32().default(0).exactOptional(),
        pageSize: z.int32().default(15).exactOptional(),
        query: z.string().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        includeHeaders: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(MessagesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogId: t.procedure
    .input(
      z.object({
        logId: z.string(),
        application: z
          .string()
          .meta({
            description:
              'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
          })
          .exactOptional(),
        breadcrumbs: z
          .array(BreadcrumbSchema)
          .meta({ description: 'A list of breadcrumbs preceding this log message.' })
          .exactOptional(),
        category: z
          .string()
          .meta({
            description:
              'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.\r\nWhen logging through a logging framework, this field will be provided by the framework and not something that needs to be set manually.',
          })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description:
              "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
          })
          .exactOptional(),
        cookies: z
          .array(ItemSchema)
          .meta({
            description:
              'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
          })
          .exactOptional(),
        correlationId: z
          .string()
          .meta({
            description:
              'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
          })
          .exactOptional(),
        data: z
          .array(ItemSchema)
          .meta({
            description:
              'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
          })
          .exactOptional(),
        dateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
          })
          .exactOptional(),
        detail: z
          .string()
          .meta({
            description:
              "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
          })
          .exactOptional(),
        form: z
          .array(ItemSchema)
          .meta({
            description:
              'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
          })
          .exactOptional(),
        hostname: z
          .string()
          .meta({ description: 'The hostname of the server logging the message.' })
          .exactOptional(),
        method: z
          .string()
          .meta({
            description:
              "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
          })
          .exactOptional(),
        queryString: z
          .array(ItemSchema)
          .meta({
            description:
              'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
          })
          .exactOptional(),
        serverVariables: z
          .array(ItemSchema)
          .meta({
            description:
              'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
          })
          .exactOptional(),
        severity: z
          .string()
          .meta({
            description:
              'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description:
              'The source of the code logging the message. This could be the assembly name.',
          })
          .exactOptional(),
        statusCode: z
          .int32()
          .meta({
            description:
              'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'The textual title or headline of the message to log.' })
          .exactOptional(),
        titleTemplate: z
          .string()
          .meta({
            description:
              'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
          })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateMessageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3MessagesLogId: t.procedure
    .input(
      z.object({
        logId: z.string(),
        from: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Search from this date.' })
          .exactOptional(),
        query: z.string().meta({ description: 'Lucene query.' }).exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Search to this date.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogIdBulk: t.procedure
    .input(z.object({ logId: z.string(), body: z.array(CreateMessageSchema) }))
    .output(z.array(CreateBulkMessageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogIdFix: t.procedure
    .input(
      z.object({
        logId: z.string(),
        from: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Search from this date.' })
          .exactOptional(),
        query: z.string().meta({ description: 'Lucene query.' }).exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Search to this date.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3MessagesLogIdId: t.procedure
    .input(z.object({ id: z.string(), logId: z.string() }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3MessagesLogIdId: t.procedure
    .input(z.object({ id: z.string(), logId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogIdIdFix: t.procedure
    .input(
      z.object({
        id: z.string(),
        logId: z.string(),
        markAllAsFixed: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogIdIdHide: t.procedure
    .input(z.object({ id: z.string(), logId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourcemapsLogId: t.procedure.input(z.object({ logId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3Uptimechecks: t.procedure.output(z.array(UptimeCheckSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
