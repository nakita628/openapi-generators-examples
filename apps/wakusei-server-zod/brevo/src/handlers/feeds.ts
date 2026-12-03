import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      search: z.string().exactOptional(),
      startDate: z.iso.date().exactOptional(),
      endDate: z.iso.date().exactOptional(),
      sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      authType: z.enum(['basic', 'token', 'noAuth']).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(50n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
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
        .meta({ description: 'Password for basic authentication', examples: ['newsecurepass456'] })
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
  .input(z.object({ uuid: z.uuidv4() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
