import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Maximum number of domains to list from a request.', examples: [20] })
        .exactOptional(),
      since: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Get domains created after this JavaScript timestamp.',
          examples: [1609499532000],
        })
        .exactOptional(),
      until: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Get domains created before this JavaScript timestamp.',
          examples: [1612264332000],
        })
        .exactOptional(),
      teamId: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      domains: z.array(
        z.object({
          boughtAt: z
            .number()
            .nullable()
            .meta({
              description:
                'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
              examples: [1613602938882],
            }),
          createdAt: z
            .number()
            .meta({
              description: 'Timestamp in milliseconds when the domain was created in the registry.',
              examples: [1613602938882],
            }),
          creator: z
            .object({
              customerId: z.string().nullable().exactOptional(),
              email: z.string(),
              id: z.string(),
              isDomainReseller: z.boolean().exactOptional(),
              username: z.string(),
            })
            .meta({
              description:
                "An object containing information of the domain creator, including the user's id, username, and email.",
              examples: [
                {
                  email: 'demo@example.com',
                  id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                  username: 'vercel_user',
                },
              ],
            }),
          customNameservers: z
            .array(z.string())
            .meta({
              description:
                'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
              examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
            })
            .exactOptional(),
          expiresAt: z
            .number()
            .nullable()
            .meta({
              description:
                'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
              examples: [1613602938882],
            }),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the domain.',
              examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
            }),
          intendedNameservers: z
            .array(z.string())
            .meta({
              description:
                'A list of the intended nameservers for the domain to point to Vercel DNS.',
              examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
            }),
          name: z.string().meta({ description: 'The domain name.', examples: ['example.com'] }),
          nameservers: z
            .array(z.string())
            .meta({
              description: 'A list of the current nameservers of the domain.',
              examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
            }),
          orderedAt: z
            .number()
            .meta({
              description: 'Timestamp in milliseconds at which the domain was ordered.',
              examples: [1613602938882],
            })
            .exactOptional(),
          renew: z
            .boolean()
            .meta({
              description: 'Indicates whether the domain is set to automatically renew.',
              examples: [true],
            })
            .exactOptional(),
          serviceType: z
            .enum(['zeit.world', 'external', 'na'])
            .meta({
              description:
                'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
              examples: ['zeit.world'],
            }),
          transferStartedAt: z
            .number()
            .meta({
              description:
                'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
              examples: [1613602938882],
            })
            .exactOptional(),
          transferredAt: z
            .number()
            .nullable()
            .meta({
              description:
                'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
              examples: [1613602938882],
            })
            .exactOptional(),
          verified: z
            .boolean()
            .meta({ description: 'If the domain has the ownership verified.', examples: [true] }),
        }),
      ),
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
    z.object({
      domain: z
        .string()
        .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
      teamId: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      domain: z.object({
        boughtAt: z
          .number()
          .nullable()
          .meta({
            description:
              'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
            examples: [1613602938882],
          }),
        createdAt: z
          .number()
          .meta({
            description: 'Timestamp in milliseconds when the domain was created in the registry.',
            examples: [1613602938882],
          }),
        creator: z
          .object({
            customerId: z.string().nullable().exactOptional(),
            email: z.string(),
            id: z.string(),
            isDomainReseller: z.boolean().exactOptional(),
            username: z.string(),
          })
          .meta({
            description:
              "An object containing information of the domain creator, including the user's id, username, and email.",
            examples: [
              {
                email: 'demo@example.com',
                id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                username: 'vercel_user',
              },
            ],
          }),
        customNameservers: z
          .array(z.string())
          .meta({
            description:
              'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
            examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
          })
          .exactOptional(),
        expiresAt: z
          .number()
          .nullable()
          .meta({
            description:
              'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
            examples: [1613602938882],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the domain.',
            examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
          }),
        intendedNameservers: z
          .array(z.string())
          .meta({
            description:
              'A list of the intended nameservers for the domain to point to Vercel DNS.',
            examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
          }),
        name: z.string().meta({ description: 'The domain name.', examples: ['example.com'] }),
        nameservers: z
          .array(z.string())
          .meta({
            description: 'A list of the current nameservers of the domain.',
            examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
          }),
        orderedAt: z
          .number()
          .meta({
            description: 'Timestamp in milliseconds at which the domain was ordered.',
            examples: [1613602938882],
          })
          .exactOptional(),
        renew: z
          .boolean()
          .meta({
            description: 'Indicates whether the domain is set to automatically renew.',
            examples: [true],
          })
          .exactOptional(),
        serviceType: z
          .enum(['zeit.world', 'external', 'na'])
          .meta({
            description:
              'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
            examples: ['zeit.world'],
          }),
        suffix: z.boolean(),
        transferStartedAt: z
          .number()
          .meta({
            description:
              'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
            examples: [1613602938882],
          })
          .exactOptional(),
        transferredAt: z
          .number()
          .nullable()
          .meta({
            description:
              'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
            examples: [1613602938882],
          })
          .exactOptional(),
        verified: z
          .boolean()
          .meta({ description: 'If the domain has the ownership verified.', examples: [true] }),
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
    z.object({
      pagination: PaginationSchema,
      testingToken: AuthTokenSchema,
      tokens: z.array(AuthTokenSchema),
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
    z.object({
      tokenId: z
        .string()
        .meta({
          description:
            'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
          examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
        }),
    }),
  )
  .output(z.object({ token: AuthTokenSchema }).meta({ description: 'Successful response.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
