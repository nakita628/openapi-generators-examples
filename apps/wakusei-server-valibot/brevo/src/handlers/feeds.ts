import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFeeds = os
  .route({
    method: 'GET',
    path: '/feeds',
    tags: ['External Feeds'],
    summary: 'Get all external feeds',
    description:
      'Retrieves all external feeds from your Brevo account with filtering and pagination.\n\n**Use this to:**\n- Get an overview of all external data feeds\n- Find feeds by name using search functionality\n- Filter feeds by creation date range\n- Browse feeds by authentication type\n- Monitor feed library organization and usage\n\n**Key information returned:**\n- Feed details (UUID, name, URL, authentication type)\n- Feed configuration and settings\n- Creation and modification timestamps\n- Feed status and error information\n- Authentication and header configurations\n\n**Important considerations:**\n- External feeds enable dynamic content in email campaigns\n- Feeds must be accessible from Brevo servers\n- Authentication credentials are securely stored\n- Feed performance affects campaign delivery\n- Use pagination for accounts with many feeds\n- Date range filtering limited to 30 days maximum\n- Search functionality works on feed name matching\n- Internal feeds are system-managed and cannot be modified\n',
    successDescription: 'External feeds retrieved successfully',
  })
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
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      authType: v.optional(v.picklist(['basic', 'token', 'noAuth'])),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          '50',
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeeds = os
  .route({
    method: 'POST',
    path: '/feeds',
    tags: ['External Feeds'],
    summary: 'Create external feed',
    description:
      'Creates a new external feed for dynamic content in email campaigns.\n\n**Use this to:**\n- Set up external data sources for dynamic content\n- Configure authentication for protected feeds\n- Enable real-time content updates in campaigns\n- Establish connections to product catalogs, blogs, or APIs\n\n**Key information returned:**\n- Created feed UUID for reference in campaigns\n- Success confirmation\n\n**Important considerations:**\n- Feed URL must be accessible from Brevo infrastructure\n- Authentication credentials are securely encrypted\n- Test feed accessibility before campaign use\n- Consider feed response time for campaign performance\n- Monitor feed reliability and uptime\n- Use caching for frequently accessed feeds\n- Maximum 5 retry attempts allowed for failed requests\n- Custom headers support for API integration requirements\n',
    successStatus: 201,
    successDescription: 'External feed created successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsUuid = os
  .route({
    method: 'GET',
    path: '/feeds/{uuid}',
    tags: ['External Feeds'],
    summary: 'Get external feed details',
    description:
      'Retrieves details of a specific external feed by its UUID.\n\n**Use this to:**\n- Get complete configuration of an external feed\n- Check feed authentication settings\n- Review feed personalization options\n- Verify feed URL and parameters\n- Monitor feed modification history\n\n**Key information returned:**\n- Complete feed configuration and settings\n- Authentication credentials and headers\n- Personalization and fallback settings\n- Creation and modification timestamps\n- Cache and retry configurations\n\n**Important considerations:**\n- UUID must exist in your account\n- Provides complete feed information for troubleshooting\n- Essential before making modifications\n- Shows current feed health status\n- Useful for debugging feed issues\n',
    successDescription: 'External feed details retrieved successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFeedsUuid = os
  .route({
    method: 'PUT',
    path: '/feeds/{uuid}',
    tags: ['External Feeds'],
    summary: 'Update external feed',
    description:
      'Updates configuration of an existing external feed.\n\n**Use this to:**\n- Update feed URLs when data sources change\n- Modify authentication credentials\n- Change cache and retry settings\n- Update custom headers\n- Rename feeds for better organization\n\n**Key information returned:**\n- Success confirmation message\n\n**Important considerations:**\n- Only provided fields will be updated\n- Feed UUID must exist in your account\n- Authentication changes require verification\n- URL changes should be tested before campaign use\n- Monitor campaigns using this feed after updates\n',
    successStatus: 204,
    successDescription: 'External feed updated successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFeedsUuid = os
  .route({
    method: 'DELETE',
    path: '/feeds/{uuid}',
    tags: ['External Feeds'],
    summary: 'Delete external feed',
    description:
      'Deletes an external feed from your Brevo account.\n\n**Use this to:**\n- Remove external feeds that are no longer needed\n- Clean up unused data sources\n- Remove test or outdated feeds\n- Maintain organized feed library\n\n**Key information returned:**\n- Success confirmation message\n\n**Important considerations:**\n- This action is PERMANENT and cannot be undone\n- Feed configuration and history will be lost\n- Check if feed is used in active campaigns before deletion\n- Remove feed references from email templates\n- Consider deactivating instead of deleting if unsure\n',
    successStatus: 204,
    successDescription: 'External feed deleted successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
