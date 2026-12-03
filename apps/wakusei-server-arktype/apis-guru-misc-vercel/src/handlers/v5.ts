import { os } from '@orpc/server'
import { type } from 'arktype'
import { AuthTokenSchema, PaginationSchema } from '../components'

export const getV5Domains = os
  .route({
    method: 'GET',
    path: '/v5/domains',
    tags: ['domains'],
    summary: 'List all the domains',
    description:
      'Retrieves a list of domains registered for the authenticating user. By default it returns the last 20 domains if no limit is provided.',
    successDescription: 'Successful response retrieving a list of domains.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of domains to list from a request.'),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get domains created after this JavaScript timestamp.'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get domains created before this JavaScript timestamp.'),
      'teamId?': type('string'),
    }),
  )
  .output(
    type({
      domains: type(
        type({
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
          nameservers: type('string[]').describe(
            'A list of the current nameservers of the domain.',
          ),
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
      ).array(),
      pagination: PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV5DomainsDomain = os
  .route({
    method: 'GET',
    path: '/v5/domains/{domain}',
    tags: ['domains'],
    summary: 'Get Information for a Single Domain',
    description: 'Get information for a single domain in an account or team.',
    successDescription: 'Successful response retrieving an information for a specific domains.',
  })
  .input(
    type({ domain: type('string').describe('The name of the domain.'), 'teamId?': type('string') }),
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
        suffix: 'boolean',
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

export const getV5UserTokens = os
  .route({
    method: 'GET',
    path: '/v5/user/tokens',
    tags: ['authentication'],
    summary: 'List Auth Tokens',
    description: "Retrieve a list of the current User's authentication tokens.",
  })
  .output(
    type({
      pagination: PaginationSchema,
      testingToken: AuthTokenSchema,
      tokens: type(AuthTokenSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV5UserTokensTokenId = os
  .route({
    method: 'GET',
    path: '/v5/user/tokens/{tokenId}',
    tags: ['authentication'],
    summary: 'Get Auth Token Metadata',
    description:
      'Retrieve metadata about an authentication token belonging to the currently authenticated User.',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      tokenId: type('string').describe(
        'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
      ),
    }),
  )
  .output(type({ token: AuthTokenSchema }).describe('Successful response.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
