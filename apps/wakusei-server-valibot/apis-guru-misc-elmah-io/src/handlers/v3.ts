import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(DeploymentSchema))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      logId: v.string(),
      application: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Optional string to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log.\r\nIf not set, the application name "Heartbeats" will be set on all log messages generated from this heartbeat.',
          ),
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(8192)),
          v.description(
            'If result is "Degraded" or "Unhealthy" you can use this property to specify why.',
          ),
        ),
      ),
      result: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(9)),
          v.description(
            'The result of this heartbeat. Can be "Healthy, "Degraded", or "Unhealthy". Defaults to "Healthy"',
          ),
        ),
      ),
      took: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Optional long for specifying how many milliseconds it took to execute the task resulting in this heartbeat. This can be used to get a better overview\r\nof how long a scheduled task or service is running or to figure out if the grace period should be increased.',
          ),
        ),
      ),
      version: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Optional string to identify which version of your application logged this message. If not specified, any errors, warnings, or information messages will get\r\nthe newest version number created through deployment tracking as with normal log messages.',
          ),
        ),
      ),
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
  .output(v.array(LogSchema))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(v.array(v.string()))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      logId: v.string(),
      pageIndex: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      query: v.optional(v.string()),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      includeHeaders: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      logId: v.string(),
      application: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
          ),
        ),
      ),
      breadcrumbs: v.optional(
        v.pipe(
          v.array(BreadcrumbSchema),
          v.description('A list of breadcrumbs preceding this log message.'),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.\r\nWhen logging through a logging framework, this field will be provided by the framework and not something that needs to be set manually.',
          ),
        ),
      ),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
          ),
        ),
      ),
      cookies: v.optional(
        v.pipe(
          v.array(ItemSchema),
          v.description(
            'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
          ),
        ),
      ),
      correlationId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
          ),
        ),
      ),
      data: v.optional(
        v.pipe(
          v.array(ItemSchema),
          v.description(
            'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
          ),
        ),
      ),
      dateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
          ),
        ),
      ),
      detail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
          ),
        ),
      ),
      form: v.optional(
        v.pipe(
          v.array(ItemSchema),
          v.description(
            'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
          ),
        ),
      ),
      hostname: v.optional(
        v.pipe(v.string(), v.description('The hostname of the server logging the message.')),
      ),
      method: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
          ),
        ),
      ),
      queryString: v.optional(
        v.pipe(
          v.array(ItemSchema),
          v.description(
            'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
          ),
        ),
      ),
      serverVariables: v.optional(
        v.pipe(
          v.array(ItemSchema),
          v.description(
            'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
          ),
        ),
      ),
      severity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The source of the code logging the message. This could be the assembly name.',
          ),
        ),
      ),
      statusCode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
          ),
        ),
      ),
      title: v.optional(
        v.pipe(v.string(), v.description('The textual title or headline of the message to log.')),
      ),
      titleTemplate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
          ),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
          ),
        ),
      ),
      user: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
          ),
        ),
      ),
      version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
          ),
        ),
      ),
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
    v.object({
      logId: v.string(),
      from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Search from this date.'),
        ),
      ),
      query: v.optional(v.pipe(v.string(), v.description('Lucene query.'))),
      to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Search to this date.'),
        ),
      ),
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
  .input(v.object({ logId: v.string() }))
  .output(v.array(CreateBulkMessageResultSchema))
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
    v.object({
      logId: v.string(),
      from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Search from this date.'),
        ),
      ),
      query: v.optional(v.pipe(v.string(), v.description('Lucene query.'))),
      to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Search to this date.'),
        ),
      ),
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
  .input(v.object({ id: v.string(), logId: v.string() }))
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
  .input(v.object({ id: v.string(), logId: v.string() }))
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
    v.object({
      id: v.string(),
      logId: v.string(),
      markAllAsFixed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .input(v.object({ id: v.string(), logId: v.string() }))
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
  .input(v.object({ logId: v.string() }))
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
  .output(v.array(UptimeCheckSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
