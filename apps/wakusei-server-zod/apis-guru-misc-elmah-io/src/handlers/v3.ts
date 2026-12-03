import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BreadcrumbSchema,
  CreateBulkMessageResultSchema,
  CreateDeploymentResultSchema,
  CreateDeploymentSchema,
  CreateLogResultSchema,
  CreateLogSchema,
  CreateMessageResultSchema,
  DeploymentSchema,
  ItemSchema,
  LogSchema,
  MessageSchema,
  MessagesResultSchema,
  UptimeCheckSchema,
} from '../components'

export const getV3Deployments = os
  .route({
    method: 'GET',
    path: '/v3/deployments',
    tags: ['Deployments'],
    summary: 'Fetch a list of deployments.',
    description: 'Required permission: `deployments_read`',
    successDescription: 'Request for deployments successful.',
  })
  .output(z.array(DeploymentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3Deployments = os
  .route({
    method: 'POST',
    path: '/v3/deployments',
    tags: ['Deployments'],
    summary: 'Create a new deployment.',
    description: 'Required permission: `deployments_write`',
    successStatus: 201,
    successDescription: 'Deployment was created.',
  })
  .input(CreateDeploymentSchema)
  .output(CreateDeploymentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DeploymentsId = os
  .route({
    method: 'GET',
    path: '/v3/deployments/{id}',
    tags: ['Deployments'],
    summary: 'Fetch a deployment by its ID.',
    description: 'Required permission: `deployments_read`',
    successDescription: 'Request for deployment successful.',
  })
  .input(z.object({ id: z.string() }))
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3DeploymentsId = os
  .route({
    method: 'DELETE',
    path: '/v3/deployments/{id}',
    tags: ['Deployments'],
    summary: 'Delete a deployment by its ID.',
    description:
      "This endpoint doesn't clear the version number of messages already annotated with this deployment version.<br/><br/>Required permission: `deployments_delete`",
    successStatus: 204,
    successDescription: 'Deployment was deleted.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3HeartbeatsLogIdId = os
  .route({
    method: 'POST',
    path: '/v3/heartbeats/{logId}/{id}',
    tags: ['Heartbeats'],
    summary: 'Create a new heartbeat.',
    description: 'Required permission: `heartbeats_write`',
    successDescription: 'Heartbeat was created.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3Logs = os
  .route({
    method: 'GET',
    path: '/v3/logs',
    tags: ['Logs'],
    summary: 'Fetch a list of logs.',
    description: 'Required permission: `logs_read`',
    successDescription: 'Request for logs successful.',
  })
  .output(z.array(LogSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3Logs = os
  .route({
    method: 'POST',
    path: '/v3/logs',
    tags: ['Logs'],
    summary: 'Create a new log.',
    description: 'Required permission: `logs_write`',
    successStatus: 201,
    successDescription: 'Log where successfully created.',
  })
  .input(CreateLogSchema)
  .output(CreateLogResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3LogsId = os
  .route({
    method: 'GET',
    path: '/v3/logs/{id}',
    tags: ['Logs'],
    summary: 'Fetch a log by its ID.',
    description: 'Required permission: `logs_read`',
    successDescription: 'Request for log successful.',
  })
  .input(z.object({ id: z.string() }))
  .output(LogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3LogsIdDiagnose = os
  .route({
    method: 'GET',
    path: '/v3/logs/{id}/_diagnose',
    tags: ['Logs'],
    summary: 'Help diagnose logging problems.',
    description: 'Required permission: `messages_write`',
    successDescription: 'Log was diagnosed.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3LogsIdDisable = os
  .route({
    method: 'POST',
    path: '/v3/logs/{id}/_disable',
    tags: ['Logs'],
    summary: 'Disable a log by its ID.',
    description: 'Required permission: `logs_write`',
    successDescription: 'Log was disabled.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3LogsIdEnable = os
  .route({
    method: 'POST',
    path: '/v3/logs/{id}/_enable',
    tags: ['Logs'],
    summary: 'Enable a log by its ID.',
    description: 'Required permission: `logs_write`',
    successDescription: 'Log was enabled.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3MessagesLogId = os
  .route({
    method: 'GET',
    path: '/v3/messages/{logId}',
    tags: ['Messages'],
    summary: 'Fetch messages from a log.',
    description: 'Required permission: `messages_read`',
    successDescription: 'Log found and may contain messages.',
  })
  .input(
    z.object({
      logId: z.string(),
      pageIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(15)
        .exactOptional(),
      query: z.string().exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      includeHeaders: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(MessagesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3MessagesLogId = os
  .route({
    method: 'POST',
    path: '/v3/messages/{logId}',
    tags: ['Messages'],
    summary: 'Create a new message.',
    description: 'Required permission: `messages_write`',
    successDescription: 'Message was not created.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3MessagesLogId = os
  .route({
    method: 'DELETE',
    path: '/v3/messages/{logId}',
    tags: ['Messages'],
    summary: 'Deletes a list of messages by logid and query.',
    description: 'Required permission: `messages_delete`',
    successDescription: 'Messages where deleted.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3MessagesLogIdBulk = os
  .route({
    method: 'POST',
    path: '/v3/messages/{logId}/_bulk',
    tags: ['Messages'],
    summary: 'Create one or more new messages.',
    description: 'Required permission: `messages_write`',
    successDescription:
      'Zero or more messages where successfully created. Check the response body for details.',
  })
  .input(z.object({ logId: z.string() }))
  .output(z.array(CreateBulkMessageResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3MessagesLogIdFix = os
  .route({
    method: 'POST',
    path: '/v3/messages/{logId}/_fix',
    tags: ['Messages'],
    summary: 'Mark a list of messages as fixed by logid and query.',
    description: 'Required permission: `messages_write`',
    successDescription: 'Messages where marked as fixed.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3MessagesLogIdId = os
  .route({
    method: 'GET',
    path: '/v3/messages/{logId}/{id}',
    tags: ['Messages'],
    summary: 'Fetch a message by its ID.',
    description: 'Required permission: `messages_read`',
    successDescription: 'Message found.',
  })
  .input(z.object({ id: z.string(), logId: z.string() }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3MessagesLogIdId = os
  .route({
    method: 'DELETE',
    path: '/v3/messages/{logId}/{id}',
    tags: ['Messages'],
    summary: 'Delete a message by its ID.',
    description: 'Required permission: `messages_delete`',
    successDescription: 'Message where deleted.',
  })
  .input(z.object({ id: z.string(), logId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3MessagesLogIdIdFix = os
  .route({
    method: 'POST',
    path: '/v3/messages/{logId}/{id}/_fix',
    tags: ['Messages'],
    summary: 'Fix a message by its ID.',
    description: 'Required permission: `messages_write`',
    successDescription: 'Message was fixed.',
  })
  .input(
    z.object({
      id: z.string(),
      logId: z.string(),
      markAllAsFixed: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3MessagesLogIdIdHide = os
  .route({
    method: 'POST',
    path: '/v3/messages/{logId}/{id}/_hide',
    tags: ['Messages'],
    summary: 'Hide a message by its ID.',
    description: 'Required permission: `messages_write`',
    successDescription: 'Message was hidden.',
  })
  .input(z.object({ id: z.string(), logId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3SourcemapsLogId = os
  .route({
    method: 'POST',
    path: '/v3/sourcemaps/{logId}',
    tags: ['SourceMaps'],
    summary:
      'Create or update a translation between a minified JavaScript path to the minified JavaScript and source map files.',
    description: 'Required permission: `sourcemaps_write`',
    successDescription: 'Source map was successfully created.',
  })
  .input(z.object({ logId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3Uptimechecks = os
  .route({
    method: 'GET',
    path: '/v3/uptimechecks',
    tags: ['UptimeChecks'],
    summary:
      'Fetch a list of uptime checks. Currently in closed beta. Get in contact to get access to this endpoint.',
    description: 'Required permission: `uptimechecks_read`',
    successDescription: 'Request for uptime checks successful.',
  })
  .output(z.array(UptimeCheckSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
