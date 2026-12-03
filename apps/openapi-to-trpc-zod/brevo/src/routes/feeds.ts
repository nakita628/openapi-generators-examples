import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        authType: z.enum(['basic', 'token', 'noAuth']).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(500n))
          .default(50n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: 'Total number of feeds', examples: [18] }),
        feeds: z
          .array(
            z.object({
              id: z
                .uuidv4()
                .meta({
                  description: 'Unique identifier of the feed',
                  examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
                }),
              name: z
                .string()
                .meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
              url: z
                .url()
                .meta({
                  description: 'URL of the external data source',
                  examples: ['https://api.example.com/products'],
                }),
              authType: z
                .enum(['basic', 'token', 'noAuth'])
                .meta({
                  description: 'Authentication type for accessing the feed',
                  examples: ['token'],
                }),
              username: z
                .string()
                .meta({
                  description:
                    "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                  examples: ['apiuser'],
                })
                .exactOptional(),
              password: z
                .string()
                .meta({
                  description:
                    "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                  examples: ['apipass'],
                })
                .exactOptional(),
              token: z
                .string()
                .meta({
                  description:
                    "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
                  examples: ['abc123token456'],
                })
                .exactOptional(),
              maxRetries: z
                .int()
                .min(1)
                .max(5)
                .meta({
                  description: 'Maximum number of retry attempts for failed requests',
                  examples: [3],
                }),
              cache: z
                .boolean()
                .meta({ description: 'Whether to cache the feed response', examples: [true] }),
              headers: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: 'Header name', examples: ['Authorization'] }),
                    value: z
                      .string()
                      .meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
                  }),
                )
                .nullable()
                .meta({ description: 'Custom HTTP headers for the feed request' })
                .exactOptional(),
              createdAt: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Feed creation timestamp',
                  examples: ['2025-09-18T13:29:27.208Z'],
                }),
              modifiedAt: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Feed last modification timestamp',
                  examples: ['2025-09-18T13:29:27.208Z'],
                }),
            }),
          )
          .meta({ description: 'List of external feeds' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeeds: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
        url: z
          .url()
          .meta({
            description: 'URL of the external data source',
            examples: ['https://api.example.com/products'],
          }),
        authType: z
          .enum(['basic', 'token', 'noAuth'])
          .default('noAuth')
          .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description: "Username for basic authentication (required if authType is 'basic')",
            examples: ['api_user'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: "Password for basic authentication (required if authType is 'basic')",
            examples: ['secure_pass123'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: "Token for token-based authentication (required if authType is 'token')",
            examples: ['token_abc123'],
          })
          .exactOptional(),
        maxRetries: z
          .int()
          .min(1)
          .max(5)
          .default(5)
          .meta({
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
          })
          .exactOptional(),
        cache: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to cache the feed response', examples: [true] })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Header name', examples: ['Authorization'] }),
              value: z.string().meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
            }),
          )
          .meta({ description: 'Custom HTTP headers for the feed request' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .uuidv4()
          .meta({
            description: 'UUID of the created feed',
            examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsUuid: t.procedure
    .input(z.object({ uuid: z.uuidv4() }))
    .output(
      z.object({
        id: z
          .uuidv4()
          .meta({
            description: 'Unique identifier of the feed',
            examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
        url: z
          .url()
          .meta({
            description: 'URL of the external data source',
            examples: ['https://api.example.com/products'],
          }),
        authType: z
          .enum(['basic', 'token', 'noAuth'])
          .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] }),
        username: z
          .string()
          .nullable()
          .meta({
            description:
              "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
            examples: ['api_user'],
          })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({
            description:
              "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
            examples: ['secure_pass123'],
          })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .meta({
            description:
              "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
            examples: ['token_abc123'],
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Header name', examples: ['Authorization'] }),
              value: z.string().meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
            }),
          )
          .nullable()
          .meta({ description: 'Custom HTTP headers for the feed request' })
          .exactOptional(),
        maxRetries: z
          .int()
          .min(1)
          .max(5)
          .meta({
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
          }),
        cache: z
          .boolean()
          .meta({ description: 'Whether to cache the feed response', examples: [true] }),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Feed creation timestamp', examples: ['2025-09-18T13:29:27.208Z'] }),
        modifiedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Feed last modification timestamp',
            examples: ['2025-09-18T13:29:27.208Z'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedsUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuidv4(),
        name: z
          .string()
          .meta({ description: 'Name of the feed', examples: ['Updated Product Catalog'] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            description: 'URL of the external data source',
            examples: ['https://api.newstore.com/products/v2'],
          })
          .exactOptional(),
        authType: z
          .enum(['basic', 'token', 'noAuth'])
          .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'Username for basic authentication', examples: ['apiuser'] })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: 'Password for basic authentication',
            examples: ['newsecurepass456'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: 'Token for token-based authentication',
            examples: ['newabc123token789'],
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Header name', examples: ['X-API-Version'] }),
              value: z.string().meta({ description: 'Header value', examples: ['v2'] }),
            }),
          )
          .meta({ description: 'Custom HTTP headers for the feed request' })
          .exactOptional(),
        maxRetries: z
          .int()
          .min(1)
          .max(5)
          .meta({
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
          })
          .exactOptional(),
        cache: z
          .boolean()
          .meta({ description: 'Whether to cache the feed response', examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeedsUuid: t.procedure.input(z.object({ uuid: z.uuidv4() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
