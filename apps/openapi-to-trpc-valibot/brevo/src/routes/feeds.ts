import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure
    .input(
      v.object({
        search: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        authType: v.optional(v.picklist(['basic', 'token', 'noAuth'])),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          50n,
        ),
        offset: v.optional(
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
          0n,
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of feeds'),
          v.metadata({ examples: [18] }),
        ),
        feeds: v.pipe(
          v.array(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                  ),
                ),
                v.description('Unique identifier of the feed'),
                v.metadata({ examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the feed'),
                v.metadata({ examples: ['Product Catalog Feed'] }),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('URL of the external data source'),
                v.metadata({ examples: ['https://api.example.com/products'] }),
              ),
              authType: v.pipe(
                v.picklist(['basic', 'token', 'noAuth']),
                v.description('Authentication type for accessing the feed'),
                v.metadata({ examples: ['token'] }),
              ),
              username: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                  ),
                  v.metadata({ examples: ['apiuser'] }),
                ),
              ),
              password: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                  ),
                  v.metadata({ examples: ['apipass'] }),
                ),
              ),
              token: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
                  ),
                  v.metadata({ examples: ['abc123token456'] }),
                ),
              ),
              maxRetries: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
                v.description('Maximum number of retry attempts for failed requests'),
                v.metadata({ examples: [3] }),
              ),
              cache: v.pipe(
                v.boolean(),
                v.description('Whether to cache the feed response'),
                v.metadata({ examples: [true] }),
              ),
              headers: v.optional(
                v.pipe(
                  v.nullable(
                    v.array(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Header name'),
                          v.metadata({ examples: ['Authorization'] }),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('Header value'),
                          v.metadata({ examples: ['Bearer xyz789'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description('Custom HTTP headers for the feed request'),
                ),
              ),
              createdAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Feed creation timestamp'),
                v.metadata({ examples: ['2025-09-18T13:29:27.208Z'] }),
              ),
              modifiedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Feed last modification timestamp'),
                v.metadata({ examples: ['2025-09-18T13:29:27.208Z'] }),
              ),
            }),
          ),
          v.description('List of external feeds'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeeds: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the feed'),
          v.metadata({ examples: ['Product Catalog Feed'] }),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL of the external data source'),
          v.metadata({ examples: ['https://api.example.com/products'] }),
        ),
        authType: v.pipe(
          v.optional(v.picklist(['basic', 'token', 'noAuth']), 'noAuth'),
          v.description('Authentication type for accessing the feed'),
          v.metadata({ examples: ['token'] }),
        ),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description("Username for basic authentication (required if authType is 'basic')"),
            v.metadata({ examples: ['api_user'] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description("Password for basic authentication (required if authType is 'basic')"),
            v.metadata({ examples: ['secure_pass123'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description("Token for token-based authentication (required if authType is 'token')"),
            v.metadata({ examples: ['token_abc123'] }),
          ),
        ),
        maxRetries: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), 5),
          v.description('Maximum number of retry attempts for failed requests'),
          v.metadata({ examples: [3] }),
        ),
        cache: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to cache the feed response'),
          v.metadata({ examples: [true] }),
        ),
        headers: v.optional(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('Header name'),
                  v.metadata({ examples: ['Authorization'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('Header value'),
                  v.metadata({ examples: ['Bearer xyz789'] }),
                ),
              }),
            ),
            v.description('Custom HTTP headers for the feed request'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          v.description('UUID of the created feed'),
          v.metadata({ examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsUuid: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          v.description('Unique identifier of the feed'),
          v.metadata({ examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the feed'),
          v.metadata({ examples: ['Product Catalog Feed'] }),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL of the external data source'),
          v.metadata({ examples: ['https://api.example.com/products'] }),
        ),
        authType: v.pipe(
          v.picklist(['basic', 'token', 'noAuth']),
          v.description('Authentication type for accessing the feed'),
          v.metadata({ examples: ['token'] }),
        ),
        username: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
            ),
            v.metadata({ examples: ['api_user'] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
            ),
            v.metadata({ examples: ['secure_pass123'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
            ),
            v.metadata({ examples: ['token_abc123'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('Header name'),
                    v.metadata({ examples: ['Authorization'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('Header value'),
                    v.metadata({ examples: ['Bearer xyz789'] }),
                  ),
                }),
              ),
            ),
            v.description('Custom HTTP headers for the feed request'),
          ),
        ),
        maxRetries: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
          v.description('Maximum number of retry attempts for failed requests'),
          v.metadata({ examples: [3] }),
        ),
        cache: v.pipe(
          v.boolean(),
          v.description('Whether to cache the feed response'),
          v.metadata({ examples: [true] }),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Feed creation timestamp'),
          v.metadata({ examples: ['2025-09-18T13:29:27.208Z'] }),
        ),
        modifiedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Feed last modification timestamp'),
          v.metadata({ examples: ['2025-09-18T13:29:27.208Z'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedsUuid: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the feed'),
            v.metadata({ examples: ['Updated Product Catalog'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of the external data source'),
            v.metadata({ examples: ['https://api.newstore.com/products/v2'] }),
          ),
        ),
        authType: v.optional(
          v.pipe(
            v.picklist(['basic', 'token', 'noAuth']),
            v.description('Authentication type for accessing the feed'),
            v.metadata({ examples: ['token'] }),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description('Username for basic authentication'),
            v.metadata({ examples: ['apiuser'] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('Password for basic authentication'),
            v.metadata({ examples: ['newsecurepass456'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description('Token for token-based authentication'),
            v.metadata({ examples: ['newabc123token789'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('Header name'),
                  v.metadata({ examples: ['X-API-Version'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('Header value'),
                  v.metadata({ examples: ['v2'] }),
                ),
              }),
            ),
            v.description('Custom HTTP headers for the feed request'),
          ),
        ),
        maxRetries: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
            v.description('Maximum number of retry attempts for failed requests'),
            v.metadata({ examples: [3] }),
          ),
        ),
        cache: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to cache the feed response'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeedsUuid: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
