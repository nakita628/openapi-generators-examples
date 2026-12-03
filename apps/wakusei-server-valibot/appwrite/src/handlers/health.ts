import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  HealthAntivirusSchema,
  HealthCertificateSchema,
  HealthQueueSchema,
  HealthStatusSchema,
  HealthTimeSchema,
} from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['health'],
    summary: 'Get HTTP',
    description: 'Check the Appwrite HTTP server is up and responsive.',
    successDescription: 'Health Status',
  })
  .output(HealthStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthAntiVirus = os
  .route({
    method: 'GET',
    path: '/health/anti-virus',
    tags: ['health'],
    summary: 'Get antivirus',
    description: 'Check the Appwrite Antivirus server is up and connection is successful.',
    successDescription: 'Health Antivirus',
  })
  .output(HealthAntivirusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthCache = os
  .route({
    method: 'GET',
    path: '/health/cache',
    tags: ['health'],
    summary: 'Get cache',
    description: 'Check the Appwrite in-memory cache servers are up and connection is successful.',
    successDescription: 'Health Status',
  })
  .output(HealthStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthCertificate = os
  .route({
    method: 'GET',
    path: '/health/certificate',
    tags: ['health'],
    summary: 'Get the SSL certificate for a domain',
    description: 'Get the SSL certificate for a domain',
    successDescription: 'Health Certificate',
  })
  .input(v.object({ domain: v.optional(v.string()) }))
  .output(HealthCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthDb = os
  .route({
    method: 'GET',
    path: '/health/db',
    tags: ['health'],
    summary: 'Get DB',
    description: 'Check the Appwrite database servers are up and connection is successful.',
    successDescription: 'Health Status',
  })
  .output(HealthStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthPubsub = os
  .route({
    method: 'GET',
    path: '/health/pubsub',
    tags: ['health'],
    summary: 'Get pubsub',
    description: 'Check the Appwrite pub-sub servers are up and connection is successful.',
    successDescription: 'Health Status',
  })
  .output(HealthStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueBuilds = os
  .route({
    method: 'GET',
    path: '/health/queue/builds',
    tags: ['health'],
    summary: 'Get builds queue',
    description:
      'Get the number of builds that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueCertificates = os
  .route({
    method: 'GET',
    path: '/health/queue/certificates',
    tags: ['health'],
    summary: 'Get certificates queue',
    description:
      'Get the number of certificates that are waiting to be issued against [Letsencrypt](https://letsencrypt.org/) in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueDatabases = os
  .route({
    method: 'GET',
    path: '/health/queue/databases',
    tags: ['health'],
    summary: 'Get databases queue',
    description:
      'Get the number of database changes that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      name: v.optional(v.optional(v.string(), 'database_db_main')),
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueDeletes = os
  .route({
    method: 'GET',
    path: '/health/queue/deletes',
    tags: ['health'],
    summary: 'Get deletes queue',
    description:
      'Get the number of background destructive changes that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueFailedName = os
  .route({
    method: 'GET',
    path: '/health/queue/failed/{name}',
    tags: ['health'],
    summary: 'Get number of failed queue jobs',
    description: 'Returns the amount of failed jobs in a given queue.\n',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      name: v.picklist([
        'v1-database',
        'v1-deletes',
        'v1-audits',
        'v1-mails',
        'v1-functions',
        'v1-stats-resources',
        'v1-stats-usage',
        'v1-webhooks',
        'v1-certificates',
        'v1-builds',
        'v1-messaging',
        'v1-migrations',
      ]),
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueFunctions = os
  .route({
    method: 'GET',
    path: '/health/queue/functions',
    tags: ['health'],
    summary: 'Get functions queue',
    description:
      'Get the number of function executions that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueLogs = os
  .route({
    method: 'GET',
    path: '/health/queue/logs',
    tags: ['health'],
    summary: 'Get logs queue',
    description:
      'Get the number of logs that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueMails = os
  .route({
    method: 'GET',
    path: '/health/queue/mails',
    tags: ['health'],
    summary: 'Get mails queue',
    description:
      'Get the number of mails that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueMessaging = os
  .route({
    method: 'GET',
    path: '/health/queue/messaging',
    tags: ['health'],
    summary: 'Get messaging queue',
    description:
      'Get the number of messages that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueMigrations = os
  .route({
    method: 'GET',
    path: '/health/queue/migrations',
    tags: ['health'],
    summary: 'Get migrations queue',
    description:
      'Get the number of migrations that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueStatsResources = os
  .route({
    method: 'GET',
    path: '/health/queue/stats-resources',
    tags: ['health'],
    summary: 'Get stats  resources queue',
    description:
      'Get the number of metrics that are waiting to be processed in the Appwrite stats resources queue.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueStatsUsage = os
  .route({
    method: 'GET',
    path: '/health/queue/stats-usage',
    tags: ['health'],
    summary: 'Get stats usage queue',
    description:
      'Get the number of metrics that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthQueueWebhooks = os
  .route({
    method: 'GET',
    path: '/health/queue/webhooks',
    tags: ['health'],
    summary: 'Get webhooks queue',
    description:
      'Get the number of webhooks that are waiting to be processed in the Appwrite internal queue server.',
    successDescription: 'Health Queue',
  })
  .input(
    v.object({
      threshold: v.optional(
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      ),
    }),
  )
  .output(HealthQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthStorage = os
  .route({
    method: 'GET',
    path: '/health/storage',
    tags: ['health'],
    summary: 'Get storage',
    description: 'Check the Appwrite storage device is up and connection is successful.',
    successDescription: 'Health Status',
  })
  .output(HealthStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthStorageLocal = os
  .route({
    method: 'GET',
    path: '/health/storage/local',
    tags: ['health'],
    summary: 'Get local storage',
    description: 'Check the Appwrite local storage device is up and connection is successful.',
    successDescription: 'Health Status',
  })
  .output(HealthStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthTime = os
  .route({
    method: 'GET',
    path: '/health/time',
    tags: ['health'],
    summary: 'Get time',
    description:
      'Check the Appwrite server time is synced with Google remote NTP server. We use this technology to smoothly handle leap seconds with no disruptive events. The [Network Time Protocol](https://en.wikipedia.org/wiki/Network_Time_Protocol) (NTP) is used by hundreds of millions of computers and devices to synchronize their clocks over the Internet. If your computer sets its own clock, it likely uses NTP.',
    successDescription: 'Health Time',
  })
  .output(HealthTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
