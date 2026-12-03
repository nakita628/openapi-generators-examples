import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationSchema } from '../components'

export const getV4Aliases = os
  .route({
    method: 'GET',
    path: '/v4/aliases',
    tags: ['aliases'],
    summary: 'List aliases',
    description:
      'Retrieves a list of aliases for the authenticated User or Team. When `domain` is provided, only aliases for that domain will be returned. When `projectId` is provided, it will only return the given project aliases.',
    successDescription: 'The paginated list of aliases',
  })
  .input(
    type({
      'domain?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Get only aliases of the given domain name'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get only aliases created after the provided timestamp'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of aliases to list from a request'),
      'projectId?': type('string').describe('Filter aliases from the given `projectId`'),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get aliases created after this JavaScript timestamp'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get aliases created before this JavaScript timestamp'),
      'rollbackDeploymentId?': type('string').describe(
        'Get aliases that would be rolled back for the given deployment',
      ),
      'teamId?': type('string'),
    }),
  )
  .output(
    type({
      aliases: type(
        type({
          alias: type('string').describe(
            'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
          ),
          created: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date when the alias was created'),
          'createdAt?': type('number').describe(
            'The date when the alias was created in milliseconds since the UNIX epoch',
          ),
          'creator?': type({
            email: type('string').describe('Email of the user who created the alias'),
            uid: type('string').describe('ID of the user who created the alias'),
            username: type('string').describe('Username of the user who created the alias'),
          }).describe('Information of the user who created the alias'),
          'deletedAt?': type('number').describe(
            'The date when the alias was deleted in milliseconds since the UNIX epoch',
          ),
          'deployment?': type({
            id: type('string').describe('The deployment unique identifier'),
            'meta?': type('string').describe('The deployment metadata'),
            url: type('string').describe('The deployment unique URL'),
          }).describe('A map with the deployment ID, URL and metadata'),
          deploymentId: type('string | null').describe('The deployment ID'),
          projectId: type('string | null').describe('The unique identifier of the project'),
          'protectionBypass?': type({ '[string]': 'string' }).describe(
            'Construct a type with a set of properties K of type T',
          ),
          'redirect?': type('string | null').describe(
            'Target destination domain for redirect when the alias is a redirect',
          ),
          'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
            'Status code to be used on redirect',
          ),
          uid: type('string').describe('The unique identifier of the alias'),
          'updatedAt?': type('number').describe(
            'The date when the alias was updated in milliseconds since the UNIX epoch',
          ),
        }),
      ).array(),
      pagination: PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4AliasesIdOrAlias = os
  .route({
    method: 'GET',
    path: '/v4/aliases/{idOrAlias}',
    tags: ['aliases'],
    summary: 'Get an Alias',
    description: 'Retrieves an Alias for the given host name or alias ID.',
    successDescription: 'The alias information',
  })
  .input(
    type({
      idOrAlias: type('string').describe('The alias or alias ID to be retrieved'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get the alias only if it was created after the provided timestamp'),
      'projectId?': type('string').describe(
        'Get the alias only if it is assigned to the provided project ID',
      ),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get the alias only if it was created after this JavaScript timestamp'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get the alias only if it was created before this JavaScript timestamp'),
      'teamId?': type('string'),
    }),
  )
  .output(
    type({
      alias: type('string').describe(
        'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
      ),
      created: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date when the alias was created'),
      'createdAt?': type('number').describe(
        'The date when the alias was created in milliseconds since the UNIX epoch',
      ),
      'creator?': type({
        email: type('string').describe('Email of the user who created the alias'),
        uid: type('string').describe('ID of the user who created the alias'),
        username: type('string').describe('Username of the user who created the alias'),
      }).describe('Information of the user who created the alias'),
      'deletedAt?': type('number').describe(
        'The date when the alias was deleted in milliseconds since the UNIX epoch',
      ),
      'deployment?': type({
        id: type('string').describe('The deployment unique identifier'),
        'meta?': type('string').describe('The deployment metadata'),
        url: type('string').describe('The deployment unique URL'),
      }).describe('A map with the deployment ID, URL and metadata'),
      deploymentId: type('string | null').describe('The deployment ID'),
      projectId: type('string | null').describe('The unique identifier of the project'),
      'protectionBypass?': type({ '[string]': 'string' }).describe(
        'Construct a type with a set of properties K of type T',
      ),
      'redirect?': type('string | null').describe(
        'Target destination domain for redirect when the alias is a redirect',
      ),
      'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
        'Status code to be used on redirect',
      ),
      uid: type('string').describe('The unique identifier of the alias'),
      'updatedAt?': type('number').describe(
        'The date when the alias was updated in milliseconds since the UNIX epoch',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4Domains = os
  .route({
    method: 'POST',
    path: '/v4/domains',
    tags: ['domains'],
    summary: 'Register or transfer-in a new Domain',
    description:
      'This endpoint is used for registering a new domain name with Vercel for the authenticating user, and also for initiating a domain transfer request from an external Registrar to Vercel.',
  })
  .input(
    type({
      'teamId?': type('string'),
      'method?': type('string').describe(
        'The domain operation to perform. It can be either `add` or `transfer-in`.',
      ),
    }),
  )
  .output(
    type({
      domain: type({
        boughtAt: type('number | null').describe(
          'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
        ),
        createdAt: type('number').describe(
          'Timestamp in milliseconds when the domain was created in the registry.',
        ),
        creator: type({
          'customerId?': 'string | null',
          email: 'string',
          id: 'string',
          'isDomainReseller?': 'boolean',
          username: 'string',
        }).describe(
          "An object containing information of the domain creator, including the user's id, username, and email.",
        ),
        'customNameservers?': type('string[]').describe(
          'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
        ),
        expiresAt: type('number | null').describe(
          'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
        ),
        id: type('string').describe('The unique identifier of the domain.'),
        intendedNameservers: type('string[]').describe(
          'A list of the intended nameservers for the domain to point to Vercel DNS.',
        ),
        name: type('string').describe('The domain name.'),
        nameservers: type('string[]').describe('A list of the current nameservers of the domain.'),
        'orderedAt?': type('number').describe(
          'Timestamp in milliseconds at which the domain was ordered.',
        ),
        'renew?': type('boolean').describe(
          'Indicates whether the domain is set to automatically renew.',
        ),
        serviceType: type("'zeit.world' | 'external' | 'na'").describe(
          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
        ),
        'transferStartedAt?': type('number').describe(
          'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
        ),
        'transferredAt?': type('number | null').describe(
          'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
        ),
        verified: type('boolean').describe('If the domain has the ownership verified.'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4DomainsBuy = os
  .route({
    method: 'POST',
    path: '/v4/domains/buy',
    tags: ['domains'],
    summary: 'Purchase a domain',
    description: 'Allows to purchase the specified domain.',
    successStatus: 201,
    successDescription: 'Successful response for purchasing a Domain.',
  })
  .input(
    type({
      'teamId?': type('string'),
      'expectedPrice?': type('number').describe(
        'The price you expect to be charged for the purchase.',
      ),
      name: type('string').describe('The domain name to purchase.'),
      'renew?': type('boolean').describe(
        'Indicates whether the domain should be automatically renewed.',
      ),
    }),
  )
  .output(
    type({
      domain: type({
        created: 'number',
        ns: 'string[]',
        pending: 'boolean',
        uid: 'string',
        verified: 'boolean',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4DomainsPrice = os
  .route({
    method: 'GET',
    path: '/v4/domains/price',
    tags: ['domains'],
    summary: 'Check the price for a domain',
    description: 'Check the price to purchase a domain and how long a single purchase period is.',
    successDescription: 'Successful response which returns the price of the domain and the period.',
  })
  .input(
    type({
      name: type('string').describe(
        'The name of the domain for which the price needs to be checked.',
      ),
      'type?': type("'new' | 'renewal'").describe(
        'In which status of the domain the price needs to be checked.',
      ),
      'teamId?': type('string'),
    }),
  )
  .output(
    type({
      period: type('number').describe(
        'The number of years the domain could be held before paying again.',
      ),
      price: type('number').describe('The domain price in USD.'),
    }).describe('Successful response which returns the price of the domain and the period.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4DomainsStatus = os
  .route({
    method: 'GET',
    path: '/v4/domains/status',
    tags: ['domains'],
    summary: 'Check a Domain Availability',
    description: 'Check if a domain name is available for purchase.',
    successDescription: "Successful response checking if a Domain's name is available.",
  })
  .input(
    type({
      name: type('string').describe(
        'The name of the domain for which we would like to check the status.',
      ),
      'teamId?': type('string'),
    }),
  )
  .output(type({ available: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4DomainsDomainRecords = os
  .route({
    method: 'GET',
    path: '/v4/domains/{domain}/records',
    tags: ['dns'],
    summary: 'List existing DNS records',
    description:
      'Retrieves a list of DNS records created for a domain name. By default it returns 20 records if no limit is provided. The rest can be retrieved using the pagination options.',
    successDescription: 'Successful response retrieving a list of paginated DNS records.',
  })
  .input(
    type({
      domain: type('string'),
      'limit?': type('string').describe('Maximum number of records to list from a request.'),
      'since?': type('string').describe('Get records created after this JavaScript timestamp.'),
      'until?': type('string').describe('Get records created before this JavaScript timestamp.'),
      'teamId?': type('string'),
    }),
  )
  .output(
    type(
      type('string').or(
        type({
          records: type(
            type({
              created: 'number | null',
              createdAt: 'number | null',
              creator: 'string',
              id: 'string',
              'mxPriority?': 'number',
              name: 'string',
              'priority?': 'number',
              slug: 'string',
              type: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
              updated: 'number | null',
              updatedAt: 'number | null',
              value: 'string',
            }),
          ).array(),
        }),
      ),
    ).or(
      type({
        pagination: PaginationSchema,
        records: type(
          type({
            created: 'number | null',
            createdAt: 'number | null',
            creator: 'string',
            id: 'string',
            'mxPriority?': 'number',
            name: 'string',
            'priority?': 'number',
            slug: 'string',
            type: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
            updated: 'number | null',
            updatedAt: 'number | null',
            value: 'string',
          }),
        ).array(),
      }).describe('Successful response retrieving a list of paginated DNS records.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
