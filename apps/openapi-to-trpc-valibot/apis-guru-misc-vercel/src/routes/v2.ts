import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        aliasId: v.pipe(
          v.union([v.string()]),
          v.description('The ID or alias that will be removed'),
          v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({ status: v.literal('SUCCESS') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DeploymentsIdOrUrlEvents: t.procedure
    .input(
      v.object({
        idOrUrl: v.pipe(
          v.string(),
          v.description('The unique identifier or hostname of the deployment.'),
          v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
        ),
        direction: v.pipe(
          v.optional(v.picklist(['backward', 'forward']), 'forward'),
          v.description('Order of the returned events based on the timestamp.'),
          v.metadata({ examples: ['backward'] }),
        ),
        follow: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description('When enabled, this endpoint will return live events as they happen.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Maximum number of events to return. Provide `-1` to return all available logs.',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Deployment build ID.'),
            v.metadata({ examples: ['bld_cotnkcr76'] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp for when build logs should be pulled from.'),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp for when the build logs should be pulled up until.'),
            v.metadata({ examples: [1540106318643] }),
          ),
        ),
        statusCode: v.optional(
          v.pipe(
            v.union([v.number(), v.string()]),
            v.description('HTTP status code range to filter events by.'),
            v.metadata({ examples: ['5xx'] }),
          ),
        ),
        delimiter: v.optional(
          v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [1] })),
        ),
        builds: v.optional(
          v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [1] })),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.union([
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              serial: v.string(),
              text: v.optional(v.string()),
            }),
            type: v.literal('command'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              info: v.object({
                entrypoint: v.optional(v.string()),
                name: v.string(),
                path: v.optional(v.string()),
                step: v.optional(v.string()),
                type: v.string(),
              }),
              serial: v.string(),
            }),
            type: v.literal('deployment-state'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              info: v.object({
                entrypoint: v.optional(v.string()),
                name: v.string(),
                path: v.optional(v.string()),
                step: v.optional(v.string()),
                type: v.string(),
              }),
              serial: v.string(),
            }),
            type: v.literal('delimiter'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              created: v.number(),
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              serial: v.string(),
              text: v.optional(v.string()),
            }),
            type: v.literal('exit'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              info: v.object({
                entrypoint: v.optional(v.string()),
                name: v.string(),
                path: v.optional(v.string()),
                step: v.optional(v.string()),
                type: v.string(),
              }),
              requestId: v.optional(v.string()),
              serial: v.string(),
              text: v.optional(v.string()),
            }),
            type: v.literal('middleware'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              info: v.object({
                entrypoint: v.optional(v.string()),
                name: v.string(),
                path: v.optional(v.string()),
                step: v.optional(v.string()),
                type: v.string(),
              }),
              requestId: v.optional(v.string()),
              serial: v.string(),
              statusCode: v.optional(v.number()),
              text: v.optional(v.string()),
            }),
            type: v.picklist([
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the deployment the aliases should be listed for'),
          v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        aliases: v.pipe(
          v.array(
            v.pipe(
              v.object({
                alias: v.pipe(
                  v.string(),
                  v.description(
                    'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                  ),
                  v.metadata({ examples: ['my-alias.vercel.app'] }),
                ),
                created: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date when the alias was created'),
                  v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
                ),
                protectionBypass: v.optional(
                  v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Construct a type with a set of properties K of type T'),
                  ),
                ),
                redirect: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Target destination domain for redirect when the alias is a redirect',
                    ),
                  ),
                ),
                uid: v.pipe(
                  v.string(),
                  v.description('The unique identifier of the alias'),
                  v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
                ),
              }),
              v.description('A list of the aliases assigned to the deployment'),
            ),
          ),
          v.description('A list of the aliases assigned to the deployment'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DeploymentsIdAliases: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([v.string()]),
          v.description('The ID of the deployment the aliases should be listed for'),
          v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
        ),
        teamId: v.optional(v.string()),
        alias: v.optional(
          v.pipe(
            v.string(),
            v.description('The alias we want to assign to the deployment defined in the URL'),
            v.metadata({ examples: ['my-alias.vercel.app'] }),
          ),
        ),
        redirect: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        alias: v.pipe(
          v.string(),
          v.description('The assigned alias name'),
          v.metadata({ examples: ['my-alias.vercel.app'] }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when the alias was created'),
          v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
        ),
        oldDeploymentId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The unique identifier of the previously aliased deployment, only received when the alias was used before',
            ),
            v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
          ),
        ),
        uid: v.pipe(
          v.string(),
          v.description('The unique identifier of the alias'),
          v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DomainsDomainRecords: t.procedure
    .input(
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The domain used to create the DNS record.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
        type: v.pipe(
          v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          v.description('The type of record, it could be one of the valid DNS records.'),
        ),
      }),
    )
    .output(
      v.union([
        v.object({ uid: v.string(), updated: v.number() }),
        v.object({
          uid: v.pipe(
            v.string(),
            v.description('The id of the newly created DNS record'),
            v.metadata({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DomainsDomainRecordsRecordId: t.procedure
    .input(
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        recordId: v.pipe(v.string(), v.metadata({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] })),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Files: t.procedure
    .input(v.partial(v.object({ teamId: v.string() })))
    .output(
      v.union([
        v.object({
          urls: v.pipe(
            v.array(v.string()),
            v.description('Array of URLs where the file was updated'),
            v.metadata({ examples: [['example-upload.aws.com']] }),
          ),
        }),
        v.object({}),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2IntegrationsLogDrains: t.procedure
    .input(v.partial(v.object({ teamId: v.string() })))
    .output(
      v.array(
        v.object({
          branch: v.optional(
            v.pipe(
              v.string(),
              v.description('The branch regexp of log drain'),
              v.metadata({ examples: ['feature/*'] }),
            ),
          ),
          clientId: v.optional(
            v.pipe(
              v.string(),
              v.description('The oauth2 client application id that created this log drain'),
              v.metadata({ examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'] }),
            ),
          ),
          configurationId: v.optional(
            v.pipe(
              v.string(),
              v.description('The client configuration this log drain was created with'),
              v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
            ),
          ),
          createdAt: v.pipe(
            v.number(),
            v.description('A timestamp that tells you when the log drain was created'),
            v.metadata({ examples: [1558531915505] }),
          ),
          createdFrom: v.optional(
            v.pipe(
              v.picklist(['self-served', 'integration']),
              v.description('Whether the log drain was created by an integration or by a user'),
              v.metadata({ examples: ['integration'] }),
            ),
          ),
          deliveryFormat: v.optional(
            v.pipe(
              v.picklist(['json', 'ndjson', 'syslog']),
              v.description('The delivery log format'),
              v.metadata({ examples: ['json'] }),
            ),
          ),
          environment: v.optional(
            v.pipe(
              v.picklist(['production', 'preview']),
              v.description('The environment of log drain'),
              v.metadata({ examples: ['production'] }),
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Construct a type with a set of properties K of type T'),
              v.metadata({ examples: ['{"Authorization": "Bearer 123"}'] }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the log drain. Always prefixed with `ld_`'),
            v.metadata({ examples: ['ld_nBuA7zCID8g4QZ8g'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the log drain'),
            v.metadata({ examples: ['My first log drain'] }),
          ),
          ownerId: v.pipe(
            v.string(),
            v.description(
              'The identifier of the team or user whose events will trigger the log drain',
            ),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
          projectId: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
            ),
          ),
          projectIds: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('The identifier of the projects this log drain is associated with'),
              v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
            ),
          ),
          sources: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                  v.description(
                    'The sources from which logs are currently being delivered to this log drain.',
                  ),
                  v.metadata({ examples: [['build', 'edge']] }),
                ),
              ),
              v.description(
                'The sources from which logs are currently being delivered to this log drain.',
              ),
              v.metadata({ examples: [['build', 'edge']] }),
            ),
          ),
          type: v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The type of log format'),
            v.metadata({ examples: ['json'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description('The URL to call when logs are generated'),
            v.metadata({ examples: ['https://example.com/log-drain'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2IntegrationsLogDrains: t.procedure
    .input(
      v.object({
        teamId: v.optional(v.string()),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch regexp of log drain'),
            v.metadata({ examples: ['feature/*'] }),
          ),
        ),
        deliveryFormat: v.optional(
          v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The delivery log format'),
            v.metadata({ examples: ['json'] }),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment of log drain'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Headers to be sent together with the request'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
          v.description('The name of the log drain'),
          v.metadata({ examples: ['My first log drain'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        secret: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
            v.description(
              'A secret to sign log drain notification headers so a consumer can verify their authenticity',
            ),
            v.metadata({ examples: ['a1Xsfd325fXcs'] }),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(v.picklist(['static', 'lambda', 'build', 'edge', 'external'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.regex(/^(https?|syslog\\+tls|syslog):\/\//)),
          v.description(
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
          ),
          v.metadata({ examples: ['https://example.com/log-drain'] }),
        ),
      }),
    )
    .output(
      v.object({
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch regexp of log drain'),
            v.metadata({ examples: ['feature/*'] }),
          ),
        ),
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.description('The oauth2 client application id that created this log drain'),
            v.metadata({ examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'] }),
          ),
        ),
        configurationId: v.optional(
          v.pipe(
            v.string(),
            v.description('The client configuration this log drain was created with'),
            v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
          ),
        ),
        createdAt: v.pipe(
          v.number(),
          v.description('A timestamp that tells you when the log drain was created'),
          v.metadata({ examples: [1558531915505] }),
        ),
        createdFrom: v.optional(
          v.pipe(
            v.picklist(['self-served', 'integration']),
            v.description('Whether the log drain was created by an integration or by a user'),
            v.metadata({ examples: ['integration'] }),
          ),
        ),
        deliveryFormat: v.optional(
          v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The delivery log format'),
            v.metadata({ examples: ['json'] }),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment of log drain'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Construct a type with a set of properties K of type T'),
            v.metadata({ examples: ['{"Authorization": "Bearer 123"}'] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the log drain. Always prefixed with `ld_`'),
          v.metadata({ examples: ['ld_nBuA7zCID8g4QZ8g'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the log drain'),
          v.metadata({ examples: ['My first log drain'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description(
            'The identifier of the team or user whose events will trigger the log drain',
          ),
          v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
        ),
        projectId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
          ),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The identifier of the projects this log drain is associated with'),
            v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                v.description(
                  'The sources from which logs are currently being delivered to this log drain.',
                ),
                v.metadata({ examples: [['build', 'edge']] }),
              ),
            ),
            v.description(
              'The sources from which logs are currently being delivered to this log drain.',
            ),
            v.metadata({ examples: [['build', 'edge']] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['json', 'ndjson', 'syslog']),
          v.description('The type of log format'),
          v.metadata({ examples: ['json'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL to call when logs are generated'),
          v.metadata({ examples: ['https://example.com/log-drain'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SecretsIdOrName: t.procedure
    .input(
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The name or the unique identifier to which the secret belongs to.'),
          v.metadata({ examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        created: v.pipe(
          v.number(),
          v.description('The date when the secret was created.'),
          v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the deleted secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
        uid: v.pipe(
          v.string(),
          v.description('The unique identifier of the deleted secret.'),
          v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SecretsName: t.procedure
    .input(
      v.object({
        teamId: v.optional(v.string()),
        name: v.string(),
        decryptable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the secret value can be decrypted after it has been created.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Associate a secret to a project.'),
            v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'], deprecated: true }),
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the new secret.'),
          v.metadata({ examples: ['some secret value'] }),
        ),
      }),
    )
    .output(
      v.object({
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when the secret was created.'),
          v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
        ),
        createdAt: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp for when the secret was created.'),
            v.metadata({ examples: [1609492210000] }),
          ),
        ),
        decryptable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the secret value can be decrypted after it has been created.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the project which the secret belongs to.'),
            v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
          ),
        ),
        teamId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the team the secret was created for.'),
            v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
          ),
        ),
        uid: v.pipe(
          v.string(),
          v.description('The unique identifier of the secret.'),
          v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the user who created the secret.'),
            v.metadata({ examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'] }),
          ),
        ),
        value: v.partial(v.object({ data: v.array(v.number()), type: v.literal('Buffer') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SecretsName: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Enables basic storage and retrieval of dates and times.'),
        ),
        name: v.string(),
        oldName: v.string(),
        uid: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Teams: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
            v.number(),
            v.description('Maximum number of Teams which may be returned.'),
            v.metadata({ examples: [20] }),
          ),
          since: v.pipe(
            v.number(),
            v.description('Timestamp (in milliseconds) to only include Teams created since then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          until: v.pipe(
            v.number(),
            v.description('Timestamp (in milliseconds) to only include Teams created until then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        }),
      ),
    )
    .output(
      v.pipe(
        v.object({
          pagination: PaginationSchema,
          teams: v.array(v.union([TeamSchema, TeamLimitedSchema])),
        }),
        v.description('A paginated list of teams.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamId: t.procedure
    .input(v.object({ slug: v.optional(v.string()), teamId: v.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2TeamsTeamId: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        avatar: v.optional(
          v.pipe(v.string(), v.description('The hash value of an uploaded image.')),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(140)),
            v.description('A short text that describes the team.'),
            v.metadata({
              examples: ['Our mission is to make cloud computing accessible to everyone'],
            }),
          ),
        ),
        emailDomain: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['example.com'] })),
        ),
        enablePreviewFeedback: v.optional(
          v.pipe(
            v.string(),
            v.description('Enable preview comments: one of on, off or default.'),
            v.metadata({ examples: ['on'] }),
          ),
        ),
        migrateExistingEnvVariablesToSensitive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Runs a task that migrates all existing environment variables to sensitive environment variables.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the team.'),
            v.metadata({ examples: ['My Team'] }),
          ),
        ),
        previewDeploymentSuffix: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            v.description('Suffix that will be used for all preview deployments.'),
            v.metadata({ examples: ['example.dev'] }),
          ),
        ),
        regenerateInviteCode: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Create a new invite code and replace the current one.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        remoteCaching: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Enable or disable remote caching for the team.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('Whether or not remote caching is enabled for the team'),
          ),
        ),
        saml: v.optional(
          v.partial(
            v.strictObject({
              enforced: v.pipe(
                v.boolean(),
                v.description('Require that members of the team use SAML Single Sign-On.'),
                v.metadata({ examples: [true] }),
              ),
              roles: v.record(
                v.string(),
                v.picklist(['OWNER', 'MEMBER', 'VIEWER', 'DEVELOPER', 'BILLING']),
              ),
            }),
          ),
        ),
        sensitiveEnvironmentVariablePolicy: v.optional(
          v.pipe(
            v.string(),
            v.description('Sensitive environment variable policy: one of on, off or default.'),
            v.metadata({ examples: ['on'] }),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.string(),
            v.description('A new slug for the team.'),
            v.metadata({ examples: ['my-team'] }),
          ),
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamIdMembers: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.number(),
            v.description('Limit how many teams should be returned'),
            v.metadata({ examples: [20] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp in milliseconds to only include members added since then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp in milliseconds to only include members added until then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.string(),
            v.description('Search team members by their name, username, and email.'),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['OWNER', 'MEMBER', 'DEVELOPER', 'VIEWER']),
            v.description('Only return members with the specified team role.'),
            v.metadata({ examples: ['OWNER'] }),
          ),
        ),
        excludeProject: v.optional(
          v.pipe(v.string(), v.description('Exclude members who belong to the specified project.')),
        ),
        teamId: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          emailInviteCodes: v.optional(
            v.array(
              v.object({
                createdAt: v.optional(v.number()),
                email: v.optional(v.string()),
                id: v.string(),
                isDSyncUser: v.boolean(),
                role: v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
              }),
            ),
          ),
          members: v.array(
            v.object({
              accessRequestedAt: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'Timestamp in milliseconds for when this team member was accepted by an owner.',
                  ),
                  v.metadata({ examples: [1588820733602] }),
                ),
              ),
              avatar: v.optional(
                v.pipe(
                  v.string(),
                  v.description('ID of the file for the Avatar of this member.'),
                  v.metadata({ examples: ['123a6c5209bc3778245d011443644c8d27dc2c50'] }),
                ),
              ),
              bitbucket: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      accountId: v.string(),
                      email: v.string(),
                      login: v.string(),
                      userId: v.number(),
                    }),
                  ),
                  v.description('Information about the Bitbucket account of this user.'),
                ),
              ),
              confirmed: v.pipe(
                v.boolean(),
                v.description('Boolean that indicates if this member was confirmed by an owner.'),
                v.metadata({ examples: [true] }),
              ),
              createdAt: v.pipe(
                v.number(),
                v.description('Timestamp in milliseconds when this member was added.'),
                v.metadata({ examples: [1588720733602] }),
              ),
              email: v.pipe(
                v.string(),
                v.description('The email of this member.'),
                v.metadata({ examples: ['jane.doe@example.com'] }),
              ),
              github: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      accountId: v.string(),
                      email: v.string(),
                      login: v.string(),
                      userId: v.number(),
                    }),
                  ),
                  v.description('Information about the GitHub account for this user.'),
                ),
              ),
              gitlab: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      accountId: v.string(),
                      email: v.string(),
                      login: v.string(),
                      userId: v.number(),
                    }),
                  ),
                  v.description('Information about the GitLab account of this user.'),
                ),
              ),
              joinedFrom: v.optional(
                v.pipe(
                  v.object({
                    commitId: v.optional(v.string()),
                    dsyncConnectedAt: v.optional(v.number()),
                    dsyncUserId: v.optional(v.string()),
                    gitUserId: v.optional(v.union([v.string(), v.number()])),
                    gitUserLogin: v.optional(v.string()),
                    idpUserId: v.optional(v.string()),
                    origin: v.picklist([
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
                    repoId: v.optional(v.string()),
                    repoPath: v.optional(v.string()),
                    ssoConnectedAt: v.optional(v.number()),
                    ssoUserId: v.optional(v.string()),
                  }),
                  v.description(
                    'Map with information about the members origin if they joined by requesting access.',
                  ),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The name of this user.'),
                  v.metadata({ examples: ['Jane Doe'] }),
                ),
              ),
              role: v.pipe(
                v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
                v.description('Role of this user in the team.'),
                v.metadata({ examples: ['OWNER'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.description('The ID of this user.'),
                v.metadata({ examples: ['zTuNVUXEAvvnNN3IaqinkyMw'] }),
              ),
              username: v.pipe(
                v.string(),
                v.description('The unique username of this user.'),
                v.metadata({ examples: ['jane-doe'] }),
              ),
            }),
          ),
          pagination: v.object({
            count: v.pipe(
              v.number(),
              v.description('Amount of items in the current page.'),
              v.metadata({ examples: [20] }),
            ),
            hasNext: v.boolean(),
            next: v.pipe(
              v.nullable(v.number()),
              v.description('Timestamp that must be used to request the next page.'),
              v.metadata({ examples: [1540095775951] }),
            ),
            prev: v.pipe(
              v.nullable(v.number()),
              v.description('Timestamp that must be used to request the previous page.'),
              v.metadata({ examples: [1540095775951] }),
            ),
          }),
        }),
        v.description('Paginated list of members for the team.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2User: t.procedure
    .output(
      v.pipe(
        v.object({ user: v.union([AuthUserSchema, AuthUserLimitedSchema]) }),
        v.description('Successful response.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
