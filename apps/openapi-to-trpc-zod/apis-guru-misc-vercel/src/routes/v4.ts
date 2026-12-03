import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema } from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  getV4Aliases: t.procedure
    .input(
      z.object({
        domain: z
          .xor([z.array(z.any()), z.string()])
          .meta({
            description: 'Get only aliases of the given domain name',
            examples: ['my-test-domain.com'],
          })
          .exactOptional(),
        from: z
          .number()
          .meta({
            description: 'Get only aliases created after the provided timestamp',
            examples: [1540095775951],
            deprecated: true,
          })
          .exactOptional(),
        limit: z
          .number()
          .meta({ description: 'Maximum number of aliases to list from a request', examples: [10] })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Filter aliases from the given `projectId`',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          })
          .exactOptional(),
        since: z
          .number()
          .meta({
            description: 'Get aliases created after this JavaScript timestamp',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .number()
          .meta({
            description: 'Get aliases created before this JavaScript timestamp',
            examples: [1540095775951],
          })
          .exactOptional(),
        rollbackDeploymentId: z
          .string()
          .meta({
            description: 'Get aliases that would be rolled back for the given deployment',
            examples: ['dpl_XXX'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        aliases: z.array(
          z.object({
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
            createdAt: z
              .number()
              .meta({
                description:
                  'The date when the alias was created in milliseconds since the UNIX epoch',
                examples: [1540095775941],
              })
              .exactOptional(),
            creator: z
              .object({
                email: z
                  .string()
                  .meta({
                    description: 'Email of the user who created the alias',
                    examples: ['john-doe@gmail.com'],
                  }),
                uid: z
                  .string()
                  .meta({
                    description: 'ID of the user who created the alias',
                    examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                  }),
                username: z
                  .string()
                  .meta({
                    description: 'Username of the user who created the alias',
                    examples: ['john-doe'],
                  }),
              })
              .meta({ description: 'Information of the user who created the alias' })
              .exactOptional(),
            deletedAt: z
              .number()
              .meta({
                description:
                  'The date when the alias was deleted in milliseconds since the UNIX epoch',
                examples: [1540095775941],
              })
              .exactOptional(),
            deployment: z
              .object({
                id: z
                  .string()
                  .meta({
                    description: 'The deployment unique identifier',
                    examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                  }),
                meta: z
                  .string()
                  .meta({ description: 'The deployment metadata', examples: [{}] })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description: 'The deployment unique URL',
                    examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                  }),
              })
              .meta({ description: 'A map with the deployment ID, URL and metadata' })
              .exactOptional(),
            deploymentId: z
              .string()
              .nullable()
              .meta({
                description: 'The deployment ID',
                examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
              }),
            projectId: z
              .string()
              .nullable()
              .meta({
                description: 'The unique identifier of the project',
                examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
              }),
            protectionBypass: z
              .record(z.string(), z.string())
              .meta({ description: 'Construct a type with a set of properties K of type T' })
              .exactOptional(),
            redirect: z
              .string()
              .nullable()
              .meta({
                description: 'Target destination domain for redirect when the alias is a redirect',
              })
              .exactOptional(),
            redirectStatusCode: z
              .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
              .nullable()
              .meta({ description: 'Status code to be used on redirect' })
              .exactOptional(),
            uid: z.string().meta({ description: 'The unique identifier of the alias' }),
            updatedAt: z
              .number()
              .meta({
                description:
                  'The date when the alias was updated in milliseconds since the UNIX epoch',
                examples: [1540095775941],
              })
              .exactOptional(),
          }),
        ),
        pagination: PaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AliasesIdOrAlias: t.procedure
    .input(
      z.object({
        from: z
          .number()
          .meta({
            description: 'Get the alias only if it was created after the provided timestamp',
            examples: [1540095775951],
            deprecated: true,
          })
          .exactOptional(),
        idOrAlias: z
          .string()
          .meta({
            description: 'The alias or alias ID to be retrieved',
            examples: ['example.vercel.app'],
          }),
        projectId: z
          .string()
          .meta({
            description: 'Get the alias only if it is assigned to the provided project ID',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          })
          .exactOptional(),
        since: z
          .number()
          .meta({
            description: 'Get the alias only if it was created after this JavaScript timestamp',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .number()
          .meta({
            description: 'Get the alias only if it was created before this JavaScript timestamp',
            examples: [1540095775951],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        alias: z
          .string()
          .meta({
            description: 'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
            examples: ['my-alias.vercel.app'],
          }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date when the alias was created',
            examples: ['2017-04-26T23:00:34.232Z'],
          }),
        createdAt: z
          .number()
          .meta({
            description: 'The date when the alias was created in milliseconds since the UNIX epoch',
            examples: [1540095775941],
          })
          .exactOptional(),
        creator: z
          .object({
            email: z
              .string()
              .meta({
                description: 'Email of the user who created the alias',
                examples: ['john-doe@gmail.com'],
              }),
            uid: z
              .string()
              .meta({
                description: 'ID of the user who created the alias',
                examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
              }),
            username: z
              .string()
              .meta({
                description: 'Username of the user who created the alias',
                examples: ['john-doe'],
              }),
          })
          .meta({ description: 'Information of the user who created the alias' })
          .exactOptional(),
        deletedAt: z
          .number()
          .meta({
            description: 'The date when the alias was deleted in milliseconds since the UNIX epoch',
            examples: [1540095775941],
          })
          .exactOptional(),
        deployment: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The deployment unique identifier',
                examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
              }),
            meta: z
              .string()
              .meta({ description: 'The deployment metadata', examples: [{}] })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'The deployment unique URL',
                examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
              }),
          })
          .meta({ description: 'A map with the deployment ID, URL and metadata' })
          .exactOptional(),
        deploymentId: z
          .string()
          .nullable()
          .meta({
            description: 'The deployment ID',
            examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
          }),
        projectId: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the project',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        protectionBypass: z
          .record(z.string(), z.string())
          .meta({ description: 'Construct a type with a set of properties K of type T' })
          .exactOptional(),
        redirect: z
          .string()
          .nullable()
          .meta({
            description: 'Target destination domain for redirect when the alias is a redirect',
          })
          .exactOptional(),
        redirectStatusCode: z
          .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
          .nullable()
          .meta({ description: 'Status code to be used on redirect' })
          .exactOptional(),
        uid: z.string().meta({ description: 'The unique identifier of the alias' }),
        updatedAt: z
          .number()
          .meta({
            description: 'The date when the alias was updated in milliseconds since the UNIX epoch',
            examples: [1540095775941],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Domains: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        method: z
          .string()
          .meta({
            description:
              'The domain operation to perform. It can be either `add` or `transfer-in`.',
            examples: ['transfer-in'],
          })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4DomainsBuy: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        expectedPrice: z
          .number()
          .meta({
            description: 'The price you expect to be charged for the purchase.',
            examples: [10],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The domain name to purchase.', examples: ['example.com'] }),
        renew: z
          .boolean()
          .meta({
            description: 'Indicates whether the domain should be automatically renewed.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        domain: z.object({
          created: z.number(),
          ns: z.array(z.string()),
          pending: z.boolean(),
          uid: z.string(),
          verified: z.boolean(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4DomainsPrice: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the domain for which the price needs to be checked.',
            examples: ['example.com'],
          }),
        type: z
          .enum(['new', 'renewal'])
          .meta({
            description: 'In which status of the domain the price needs to be checked.',
            examples: ['new'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          period: z
            .number()
            .meta({
              description: 'The number of years the domain could be held before paying again.',
              examples: [1],
            }),
          price: z.number().meta({ description: 'The domain price in USD.', examples: [20] }),
        })
        .meta({
          description: 'Successful response which returns the price of the domain and the period.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4DomainsStatus: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the domain for which we would like to check the status.',
            examples: ['example.com'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({ available: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4DomainsDomainRecords: t.procedure
    .input(
      z.object({
        domain: z.string().meta({ examples: ['example.com'] }),
        limit: z
          .string()
          .meta({
            description: 'Maximum number of records to list from a request.',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .string()
          .meta({
            description: 'Get records created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .string()
          .meta({
            description: 'Get records created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.string(),
        z.object({
          records: z.array(
            z.object({
              created: z.number().nullable(),
              createdAt: z.number().nullable(),
              creator: z.string(),
              id: z.string(),
              mxPriority: z.number().exactOptional(),
              name: z.string(),
              priority: z.number().exactOptional(),
              slug: z.string(),
              type: z.enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
              updated: z.number().nullable(),
              updatedAt: z.number().nullable(),
              value: z.string(),
            }),
          ),
        }),
        z
          .object({
            pagination: PaginationSchema,
            records: z.array(
              z.object({
                created: z.number().nullable(),
                createdAt: z.number().nullable(),
                creator: z.string(),
                id: z.string(),
                mxPriority: z.number().exactOptional(),
                name: z.string(),
                priority: z.number().exactOptional(),
                slug: z.string(),
                type: z.enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
                updated: z.number().nullable(),
                updatedAt: z.number().nullable(),
                value: z.string(),
              }),
            ),
          })
          .meta({ description: 'Successful response retrieving a list of paginated DNS records.' }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
