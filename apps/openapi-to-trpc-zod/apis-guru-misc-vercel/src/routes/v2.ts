import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuthUserLimitedSchema,
  AuthUserSchema,
  PaginationSchema,
  TeamLimitedSchema,
  TeamSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  deleteV2AliasesAliasId: t.procedure
    .input(
      z.object({
        aliasId: z
          .xor([z.string()])
          .meta({
            description: 'The ID or alias that will be removed',
            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({ status: z.literal('SUCCESS') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DeploymentsIdOrUrlEvents: t.procedure
    .input(
      z.object({
        idOrUrl: z
          .string()
          .meta({
            description: 'The unique identifier or hostname of the deployment.',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
        direction: z
          .enum(['backward', 'forward'])
          .default('forward')
          .meta({
            description: 'Order of the returned events based on the timestamp.',
            examples: ['backward'],
          })
          .exactOptional(),
        follow: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description: 'When enabled, this endpoint will return live events as they happen.',
            examples: [1],
          })
          .exactOptional(),
        limit: z
          .number()
          .meta({
            description:
              'Maximum number of events to return. Provide `-1` to return all available logs.',
            examples: [100],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Deployment build ID.', examples: ['bld_cotnkcr76'] })
          .exactOptional(),
        since: z
          .number()
          .meta({
            description: 'Timestamp for when build logs should be pulled from.',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .number()
          .meta({
            description: 'Timestamp for when the build logs should be pulled up until.',
            examples: [1540106318643],
          })
          .exactOptional(),
        statusCode: z
          .xor([z.number(), z.string()])
          .meta({ description: 'HTTP status code range to filter events by.', examples: ['5xx'] })
          .exactOptional(),
        delimiter: z
          .union([z.literal(0), z.literal(1)])
          .meta({ examples: [1] })
          .exactOptional(),
        builds: z
          .union([z.literal(0), z.literal(1)])
          .meta({ examples: [1] })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.xor([
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              serial: z.string(),
              text: z.string().exactOptional(),
            }),
            type: z.literal('command'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              info: z.object({
                entrypoint: z.string().exactOptional(),
                name: z.string(),
                path: z.string().exactOptional(),
                step: z.string().exactOptional(),
                type: z.string(),
              }),
              serial: z.string(),
            }),
            type: z.literal('deployment-state'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              info: z.object({
                entrypoint: z.string().exactOptional(),
                name: z.string(),
                path: z.string().exactOptional(),
                step: z.string().exactOptional(),
                type: z.string(),
              }),
              serial: z.string(),
            }),
            type: z.literal('delimiter'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              created: z.number(),
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              serial: z.string(),
              text: z.string().exactOptional(),
            }),
            type: z.literal('exit'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              info: z.object({
                entrypoint: z.string().exactOptional(),
                name: z.string(),
                path: z.string().exactOptional(),
                step: z.string().exactOptional(),
                type: z.string(),
              }),
              requestId: z.string().exactOptional(),
              serial: z.string(),
              text: z.string().exactOptional(),
            }),
            type: z.literal('middleware'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              info: z.object({
                entrypoint: z.string().exactOptional(),
                name: z.string(),
                path: z.string().exactOptional(),
                step: z.string().exactOptional(),
                type: z.string(),
              }),
              requestId: z.string().exactOptional(),
              serial: z.string(),
              statusCode: z.number().exactOptional(),
              text: z.string().exactOptional(),
            }),
            type: z.enum([
              'delimiter',
              'command',
              'stdout',
              'stderr',
              'exit',
              'deployment-state',
              'middleware',
              'middleware-invocation',
              'edge-function-invocation',
              'fatal',
            ]),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DeploymentsIdAliases: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the deployment the aliases should be listed for',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        aliases: z
          .array(
            z
              .object({
                alias: z
                  .string()
                  .meta({
                    description:
                      'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                    examples: ['my-alias.vercel.app'],
                  }),
                created: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The date when the alias was created',
                    examples: ['2017-04-26T23:00:34.232Z'],
                  }),
                protectionBypass: z
                  .record(z.string(), z.string())
                  .meta({ description: 'Construct a type with a set of properties K of type T' })
                  .exactOptional(),
                redirect: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Target destination domain for redirect when the alias is a redirect',
                  })
                  .exactOptional(),
                uid: z
                  .string()
                  .meta({
                    description: 'The unique identifier of the alias',
                    examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
                  }),
              })
              .meta({ description: 'A list of the aliases assigned to the deployment' }),
          )
          .meta({ description: 'A list of the aliases assigned to the deployment' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DeploymentsIdAliases: t.procedure
    .input(
      z.object({
        id: z
          .xor([z.string()])
          .meta({
            description: 'The ID of the deployment the aliases should be listed for',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
        teamId: z.string().exactOptional(),
        alias: z
          .string()
          .meta({
            description: 'The alias we want to assign to the deployment defined in the URL',
            examples: ['my-alias.vercel.app'],
          })
          .exactOptional(),
        redirect: z
          .string()
          .nullable()
          .meta({
            description:
              'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        alias: z
          .string()
          .meta({ description: 'The assigned alias name', examples: ['my-alias.vercel.app'] }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date when the alias was created',
            examples: ['2017-04-26T23:00:34.232Z'],
          }),
        oldDeploymentId: z
          .string()
          .nullable()
          .meta({
            description:
              'The unique identifier of the previously aliased deployment, only received when the alias was used before',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'The unique identifier of the alias',
            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DomainsDomainRecords: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .meta({
            description: 'The domain used to create the DNS record.',
            examples: ['example.com'],
          }),
        teamId: z.string().exactOptional(),
        type: z
          .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
          .meta({ description: 'The type of record, it could be one of the valid DNS records.' }),
      }),
    )
    .output(
      z.xor([
        z.object({ uid: z.string(), updated: z.number() }),
        z.object({
          uid: z
            .string()
            .meta({
              description: 'The id of the newly created DNS record',
              examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'],
            }),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DomainsDomainRecordsRecordId: t.procedure
    .input(
      z.object({
        domain: z.string().meta({ examples: ['example.com'] }),
        recordId: z.string().meta({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Files: t.procedure
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(
      z.xor([
        z.object({
          urls: z
            .array(z.string())
            .meta({
              description: 'Array of URLs where the file was updated',
              examples: [['example-upload.aws.com']],
            }),
        }),
        z.object({}),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2IntegrationsLogDrains: t.procedure
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          branch: z
            .string()
            .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
            .exactOptional(),
          clientId: z
            .string()
            .meta({
              description: 'The oauth2 client application id that created this log drain',
              examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
            })
            .exactOptional(),
          configurationId: z
            .string()
            .meta({
              description: 'The client configuration this log drain was created with',
              examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
            })
            .exactOptional(),
          createdAt: z
            .number()
            .meta({
              description: 'A timestamp that tells you when the log drain was created',
              examples: [1558531915505],
            }),
          createdFrom: z
            .enum(['self-served', 'integration'])
            .meta({
              description: 'Whether the log drain was created by an integration or by a user',
              examples: ['integration'],
            })
            .exactOptional(),
          deliveryFormat: z
            .enum(['json', 'ndjson', 'syslog'])
            .meta({ description: 'The delivery log format', examples: ['json'] })
            .exactOptional(),
          environment: z
            .enum(['production', 'preview'])
            .meta({ description: 'The environment of log drain', examples: ['production'] })
            .exactOptional(),
          headers: z
            .record(z.string(), z.string())
            .meta({
              description: 'Construct a type with a set of properties K of type T',
              examples: ['{"Authorization": "Bearer 123"}'],
            })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the log drain. Always prefixed with `ld_`',
              examples: ['ld_nBuA7zCID8g4QZ8g'],
            }),
          name: z
            .string()
            .meta({ description: 'The name of the log drain', examples: ['My first log drain'] }),
          ownerId: z
            .string()
            .meta({
              description:
                'The identifier of the team or user whose events will trigger the log drain',
              examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
            }),
          projectId: z
            .string()
            .nullable()
            .meta({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] })
            .exactOptional(),
          projectIds: z
            .array(z.string())
            .meta({
              description: 'The identifier of the projects this log drain is associated with',
              examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
            })
            .exactOptional(),
          sources: z
            .array(
              z
                .enum(['static', 'lambda', 'build', 'edge', 'external'])
                .meta({
                  description:
                    'The sources from which logs are currently being delivered to this log drain.',
                  examples: [['build', 'edge']],
                }),
            )
            .meta({
              description:
                'The sources from which logs are currently being delivered to this log drain.',
              examples: [['build', 'edge']],
            })
            .exactOptional(),
          type: z
            .enum(['json', 'ndjson', 'syslog'])
            .meta({ description: 'The type of log format', examples: ['json'] }),
          url: z
            .string()
            .meta({
              description: 'The URL to call when logs are generated',
              examples: ['https://example.com/log-drain'],
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2IntegrationsLogDrains: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        branch: z
          .string()
          .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
          .exactOptional(),
        deliveryFormat: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({ description: 'The delivery log format', examples: ['json'] })
          .exactOptional(),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment of log drain', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({ description: 'Headers to be sent together with the request' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[A-z0-9_ -]+$/)
          .max(100)
          .meta({ description: 'The name of the log drain', examples: ['My first log drain'] }),
        projectIds: z
          .array(z.string().regex(/^[a-zA-z0-9_]+$/))
          .min(1)
          .max(50)
          .exactOptional(),
        secret: z
          .string()
          .regex(/^[A-z0-9_ -]+$/)
          .max(100)
          .meta({
            description:
              'A secret to sign log drain notification headers so a consumer can verify their authenticity',
            examples: ['a1Xsfd325fXcs'],
          })
          .exactOptional(),
        sources: z
          .array(z.enum(['static', 'lambda', 'build', 'edge', 'external']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        url: z
          .url()
          .regex(/^(https?|syslog\\+tls|syslog):\/\//)
          .meta({
            description:
              'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
            examples: ['https://example.com/log-drain'],
          }),
      }),
    )
    .output(
      z.object({
        branch: z
          .string()
          .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
          .exactOptional(),
        clientId: z
          .string()
          .meta({
            description: 'The oauth2 client application id that created this log drain',
            examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
          })
          .exactOptional(),
        configurationId: z
          .string()
          .meta({
            description: 'The client configuration this log drain was created with',
            examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
          })
          .exactOptional(),
        createdAt: z
          .number()
          .meta({
            description: 'A timestamp that tells you when the log drain was created',
            examples: [1558531915505],
          }),
        createdFrom: z
          .enum(['self-served', 'integration'])
          .meta({
            description: 'Whether the log drain was created by an integration or by a user',
            examples: ['integration'],
          })
          .exactOptional(),
        deliveryFormat: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({ description: 'The delivery log format', examples: ['json'] })
          .exactOptional(),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment of log drain', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({
            description: 'Construct a type with a set of properties K of type T',
            examples: ['{"Authorization": "Bearer 123"}'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the log drain. Always prefixed with `ld_`',
            examples: ['ld_nBuA7zCID8g4QZ8g'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the log drain', examples: ['My first log drain'] }),
        ownerId: z
          .string()
          .meta({
            description:
              'The identifier of the team or user whose events will trigger the log drain',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          }),
        projectId: z
          .string()
          .nullable()
          .meta({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] })
          .exactOptional(),
        projectIds: z
          .array(z.string())
          .meta({
            description: 'The identifier of the projects this log drain is associated with',
            examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
          })
          .exactOptional(),
        sources: z
          .array(
            z
              .enum(['static', 'lambda', 'build', 'edge', 'external'])
              .meta({
                description:
                  'The sources from which logs are currently being delivered to this log drain.',
                examples: [['build', 'edge']],
              }),
          )
          .meta({
            description:
              'The sources from which logs are currently being delivered to this log drain.',
            examples: [['build', 'edge']],
          })
          .exactOptional(),
        type: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({ description: 'The type of log format', examples: ['json'] }),
        url: z
          .string()
          .meta({
            description: 'The URL to call when logs are generated',
            examples: ['https://example.com/log-drain'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SecretsIdOrName: t.procedure
    .input(
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The name or the unique identifier to which the secret belongs to.',
            examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        created: z
          .number()
          .meta({
            description: 'The date when the secret was created.',
            examples: ['2021-02-10T13:11:49.180Z'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the deleted secret.', examples: ['my-api-key'] }),
        uid: z
          .string()
          .meta({
            description: 'The unique identifier of the deleted secret.',
            examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SecretsName: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        name: z.string(),
        decryptable: z
          .boolean()
          .meta({
            description: 'Whether the secret value can be decrypted after it has been created.',
            examples: [true],
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Associate a secret to a project.',
            examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
            deprecated: true,
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'The value of the new secret.', examples: ['some secret value'] }),
      }),
    )
    .output(
      z.object({
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date when the secret was created.',
            examples: ['2021-02-10T13:11:49.180Z'],
          }),
        createdAt: z
          .number()
          .meta({
            description: 'Timestamp for when the secret was created.',
            examples: [1609492210000],
          })
          .exactOptional(),
        decryptable: z
          .boolean()
          .meta({
            description:
              'Indicates whether the secret value can be decrypted after it has been created.',
            examples: [true],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the secret.', examples: ['my-api-key'] }),
        projectId: z
          .string()
          .meta({
            description: 'The unique identifier of the project which the secret belongs to.',
            examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
          })
          .exactOptional(),
        teamId: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the team the secret was created for.',
            examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'The unique identifier of the secret.',
            examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
          }),
        userId: z
          .string()
          .meta({
            description: 'The unique identifier of the user who created the secret.',
            examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
          })
          .exactOptional(),
        value: z.object({
          data: z.array(z.number()).exactOptional(),
          type: z.literal('Buffer').exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SecretsName: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the secret.', examples: ['my-api-key'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Enables basic storage and retrieval of dates and times.' }),
        name: z.string(),
        oldName: z.string(),
        uid: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Teams: t.procedure
    .input(
      z.object({
        limit: z
          .number()
          .meta({ description: 'Maximum number of Teams which may be returned.', examples: [20] })
          .exactOptional(),
        since: z
          .number()
          .meta({
            description: 'Timestamp (in milliseconds) to only include Teams created since then.',
            examples: [1540095775951],
          })
          .exactOptional(),
        until: z
          .number()
          .meta({
            description: 'Timestamp (in milliseconds) to only include Teams created until then.',
            examples: [1540095775951],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          pagination: PaginationSchema,
          teams: z.array(z.xor([TeamSchema, TeamLimitedSchema])),
        })
        .meta({ description: 'A paginated list of teams.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamId: t.procedure
    .input(z.object({ slug: z.string().exactOptional(), teamId: z.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2TeamsTeamId: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        avatar: z
          .string()
          .meta({ description: 'The hash value of an uploaded image.' })
          .exactOptional(),
        description: z
          .string()
          .max(140)
          .meta({
            description: 'A short text that describes the team.',
            examples: ['Our mission is to make cloud computing accessible to everyone'],
          })
          .exactOptional(),
        emailDomain: z
          .string()
          .nullable()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        enablePreviewFeedback: z
          .string()
          .meta({
            description: 'Enable preview comments: one of on, off or default.',
            examples: ['on'],
          })
          .exactOptional(),
        migrateExistingEnvVariablesToSensitive: z
          .boolean()
          .meta({
            description:
              'Runs a task that migrates all existing environment variables to sensitive environment variables.',
            examples: [false],
          })
          .exactOptional(),
        name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the team.', examples: ['My Team'] })
          .exactOptional(),
        previewDeploymentSuffix: z
          .hostname()
          .nullable()
          .meta({
            description: 'Suffix that will be used for all preview deployments.',
            examples: ['example.dev'],
          })
          .exactOptional(),
        regenerateInviteCode: z
          .boolean()
          .meta({
            description: 'Create a new invite code and replace the current one.',
            examples: [true],
          })
          .exactOptional(),
        remoteCaching: z
          .strictObject({
            enabled: z
              .boolean()
              .meta({
                description: 'Enable or disable remote caching for the team.',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({ description: 'Whether or not remote caching is enabled for the team' })
          .exactOptional(),
        saml: z
          .strictObject({
            enforced: z
              .boolean()
              .meta({
                description: 'Require that members of the team use SAML Single Sign-On.',
                examples: [true],
              })
              .exactOptional(),
            roles: z
              .record(z.string(), z.enum(['OWNER', 'MEMBER', 'VIEWER', 'DEVELOPER', 'BILLING']))
              .exactOptional(),
          })
          .exactOptional(),
        sensitiveEnvironmentVariablePolicy: z
          .string()
          .meta({
            description: 'Sensitive environment variable policy: one of on, off or default.',
            examples: ['on'],
          })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'A new slug for the team.', examples: ['my-team'] })
          .exactOptional(),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamIdMembers: t.procedure
    .input(
      z.object({
        limit: z
          .number()
          .meta({ description: 'Limit how many teams should be returned', examples: [20] })
          .exactOptional(),
        since: z
          .number()
          .meta({
            description: 'Timestamp in milliseconds to only include members added since then.',
            examples: [1540095775951],
          })
          .exactOptional(),
        until: z
          .number()
          .meta({
            description: 'Timestamp in milliseconds to only include members added until then.',
            examples: [1540095775951],
          })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'Search team members by their name, username, and email.' })
          .exactOptional(),
        role: z
          .enum(['OWNER', 'MEMBER', 'DEVELOPER', 'VIEWER'])
          .meta({
            description: 'Only return members with the specified team role.',
            examples: ['OWNER'],
          })
          .exactOptional(),
        excludeProject: z
          .string()
          .meta({ description: 'Exclude members who belong to the specified project.' })
          .exactOptional(),
        teamId: z.string(),
      }),
    )
    .output(
      z
        .object({
          emailInviteCodes: z
            .array(
              z.object({
                createdAt: z.number().exactOptional(),
                email: z.string().exactOptional(),
                id: z.string(),
                isDSyncUser: z.boolean(),
                role: z.enum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
              }),
            )
            .exactOptional(),
          members: z.array(
            z.object({
              accessRequestedAt: z
                .number()
                .meta({
                  description:
                    'Timestamp in milliseconds for when this team member was accepted by an owner.',
                  examples: [1588820733602],
                })
                .exactOptional(),
              avatar: z
                .string()
                .meta({
                  description: 'ID of the file for the Avatar of this member.',
                  examples: ['123a6c5209bc3778245d011443644c8d27dc2c50'],
                })
                .exactOptional(),
              bitbucket: z
                .object({
                  accountId: z.string().exactOptional(),
                  email: z.string().exactOptional(),
                  login: z.string().exactOptional(),
                  userId: z.number().exactOptional(),
                })
                .meta({ description: 'Information about the Bitbucket account of this user.' })
                .exactOptional(),
              confirmed: z
                .boolean()
                .meta({
                  description: 'Boolean that indicates if this member was confirmed by an owner.',
                  examples: [true],
                }),
              createdAt: z
                .number()
                .meta({
                  description: 'Timestamp in milliseconds when this member was added.',
                  examples: [1588720733602],
                }),
              email: z
                .string()
                .meta({
                  description: 'The email of this member.',
                  examples: ['jane.doe@example.com'],
                }),
              github: z
                .object({
                  accountId: z.string().exactOptional(),
                  email: z.string().exactOptional(),
                  login: z.string().exactOptional(),
                  userId: z.number().exactOptional(),
                })
                .meta({ description: 'Information about the GitHub account for this user.' })
                .exactOptional(),
              gitlab: z
                .object({
                  accountId: z.string().exactOptional(),
                  email: z.string().exactOptional(),
                  login: z.string().exactOptional(),
                  userId: z.number().exactOptional(),
                })
                .meta({ description: 'Information about the GitLab account of this user.' })
                .exactOptional(),
              joinedFrom: z
                .object({
                  commitId: z.string().exactOptional(),
                  dsyncConnectedAt: z.number().exactOptional(),
                  dsyncUserId: z.string().exactOptional(),
                  gitUserId: z.xor([z.string(), z.number()]).exactOptional(),
                  gitUserLogin: z.string().exactOptional(),
                  idpUserId: z.string().exactOptional(),
                  origin: z.enum([
                    'import',
                    'gitlab',
                    'bitbucket',
                    'github',
                    'mail',
                    'link',
                    'teams',
                    'saml',
                    'dsync',
                    'feedback',
                  ]),
                  repoId: z.string().exactOptional(),
                  repoPath: z.string().exactOptional(),
                  ssoConnectedAt: z.number().exactOptional(),
                  ssoUserId: z.string().exactOptional(),
                })
                .meta({
                  description:
                    'Map with information about the members origin if they joined by requesting access.',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of this user.', examples: ['Jane Doe'] })
                .exactOptional(),
              role: z
                .enum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING'])
                .meta({ description: 'Role of this user in the team.', examples: ['OWNER'] }),
              uid: z
                .string()
                .meta({
                  description: 'The ID of this user.',
                  examples: ['zTuNVUXEAvvnNN3IaqinkyMw'],
                }),
              username: z
                .string()
                .meta({ description: 'The unique username of this user.', examples: ['jane-doe'] }),
            }),
          ),
          pagination: z.object({
            count: z
              .number()
              .meta({ description: 'Amount of items in the current page.', examples: [20] }),
            hasNext: z.boolean(),
            next: z
              .number()
              .nullable()
              .meta({
                description: 'Timestamp that must be used to request the next page.',
                examples: [1540095775951],
              }),
            prev: z
              .number()
              .nullable()
              .meta({
                description: 'Timestamp that must be used to request the previous page.',
                examples: [1540095775951],
              }),
          }),
        })
        .meta({ description: 'Paginated list of members for the team.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2User: t.procedure
    .output(
      z
        .object({ user: z.xor([AuthUserSchema, AuthUserLimitedSchema]) })
        .meta({ description: 'Successful response.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
