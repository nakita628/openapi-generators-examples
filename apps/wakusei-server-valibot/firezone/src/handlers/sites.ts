import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeletedGatewayTokenResponseSchema,
  DeletedGatewayTokensResponseSchema,
  GatewayCreateSchema,
  GatewayProvisionResponseSchema,
  GatewayResponseSchema,
  GatewayTokenResponseSchema,
  GatewayUpdateSchema,
  GatewaysResponseSchema,
  SiteCreateRequestSchema,
  SiteListResponseSchema,
  SiteResponseSchema,
} from '../components'

export const getSitesSiteIdGatewaysId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/gateways/{id}',
    tags: ['Gateways'],
    summary: 'Show Gateway',
    successDescription: 'Gateway Response',
  })
  .input(v.object({ site_id: v.string(), id: v.string() }))
  .output(GatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdGatewaysId = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/gateways/{id}',
    tags: ['Gateways'],
    summary: 'Update a Gateway (rename)',
    description:
      'Renames a Gateway. Gateways otherwise self-register their configuration (name, IP addresses) on first connect and can only be renamed, not fully edited, via this endpoint.\n',
    successDescription: 'Gateway Response',
  })
  .input(v.object({ site_id: v.string(), id: v.string(), gateway: GatewayUpdateSchema }))
  .output(GatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdGatewaysId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/gateways/{id}',
    tags: ['Gateways'],
    summary: 'Delete a Gateway',
    successDescription: 'Gateway Response',
  })
  .input(v.object({ site_id: v.string(), id: v.string() }))
  .output(GatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSitesSiteIdGatewaysId = os
  .route({
    method: 'PATCH',
    path: '/sites/{site_id}/gateways/{id}',
    tags: ['Gateways'],
    summary: 'Update a Gateway (rename)',
    description:
      'Renames a Gateway. Gateways otherwise self-register their configuration (name, IP addresses) on first connect and can only be renamed, not fully edited, via this endpoint.\n',
    successDescription: 'Gateway Response',
  })
  .input(v.object({ site_id: v.string(), id: v.string(), gateway: GatewayUpdateSchema }))
  .output(GatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdGatewayTokensId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/gateway_tokens/{id}',
    tags: ['Gateway Tokens'],
    summary: 'Delete a Gateway Token',
    successDescription: 'Deleted Token Response',
  })
  .input(v.object({ site_id: v.string(), id: v.string() }))
  .output(DeletedGatewayTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSites = os
  .route({
    method: 'GET',
    path: '/sites',
    tags: ['Sites'],
    summary: 'List Sites',
    successDescription: 'Site Response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(SiteListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSites = os
  .route({
    method: 'POST',
    path: '/sites',
    tags: ['Sites'],
    summary: 'Create Site',
    successStatus: 201,
    successDescription: 'Site Response',
  })
  .input(SiteCreateRequestSchema)
  .output(SiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesId = os
  .route({
    method: 'GET',
    path: '/sites/{id}',
    tags: ['Sites'],
    summary: 'Show Site',
    successDescription: 'Site Response',
  })
  .input(v.object({ id: v.string() }))
  .output(SiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesId = os
  .route({
    method: 'PUT',
    path: '/sites/{id}',
    tags: ['Sites'],
    summary: 'Update a Site',
    successDescription: 'Site Response',
  })
  .input(
    v.object({
      id: v.string(),
      site: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Site Name'),
            v.metadata({ examples: ['vpc-us-east'] }),
          ),
        }),
      ),
    }),
  )
  .output(SiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesId = os
  .route({
    method: 'DELETE',
    path: '/sites/{id}',
    tags: ['Sites'],
    summary: 'Delete a Site',
    description:
      "Deletes a Site. Deleting is not blocked when the Site still has Gateways or Resources.\n\nThe Site's Gateways, Gateway tokens, and Resources are deleted with it. Every Policy for those Resources is deleted too, and Clients lose access to them right away. The system-managed Internet Site cannot be deleted.\n",
    successDescription: 'Site Response',
  })
  .input(v.object({ id: v.string() }))
  .output(SiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSitesId = os
  .route({
    method: 'PATCH',
    path: '/sites/{id}',
    tags: ['Sites'],
    summary: 'Update a Site',
    successDescription: 'Site Response',
  })
  .input(
    v.object({
      id: v.string(),
      site: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Site Name'),
            v.metadata({ examples: ['vpc-us-east'] }),
          ),
        }),
      ),
    }),
  )
  .output(SiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdGatewayTokens = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/gateway_tokens',
    tags: ['Gateway Tokens'],
    summary: 'Create a Gateway Token',
    description:
      "Deprecated: creates a multi-owner Site token shared by all of a Site's gateways. Prefer creating a single-owner token for a specific gateway via `POST /sites/{site_id}/gateways/{gateway_id}/token`.",
    deprecated: true,
    successStatus: 201,
    successDescription: 'New Token Response',
  })
  .input(v.object({ site_id: v.string() }))
  .output(GatewayTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdGatewayTokens = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/gateway_tokens',
    tags: ['Gateway Tokens'],
    summary: 'Delete all Gateway Tokens for a Site',
    successDescription: 'Deleted Tokens Response',
  })
  .input(v.object({ site_id: v.string() }))
  .output(DeletedGatewayTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdGateways = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/gateways',
    tags: ['Gateways'],
    summary: 'List Gateways',
    successDescription: 'Gateway Response',
  })
  .input(
    v.object({
      site_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
      name: v.optional(v.string()),
      ipv4: v.optional(v.string()),
      ipv6: v.optional(v.string()),
    }),
  )
  .output(GatewaysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdGateways = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/gateways',
    tags: ['Gateways'],
    summary: 'Provision a Gateway',
    description:
      "Creates a Gateway and mints its single-owner token in one call. The token is returned once here - store it securely. If it's lost, rotate it via `POST /sites/{site_id}/gateways/{gateway_id}/token/rotate` once the Gateway has connected, or delete and re-provision it.\n\nReturning the token requires the `gateway_tokens:write` scope in addition to `gateways:write`. Set `issue_token` to `false` to create the Gateway without a token, which needs only `gateways:write`; mint its token later via `POST /sites/{site_id}/gateways/{gateway_id}/token`.\n\n`name` is optional; a random name is generated when omitted. `ipv4` and `ipv6` are the Gateway's tunnel addresses, allocated from the account's pool when the Gateway row is created - they are always present in this response, before the Gateway has ever connected.\n",
    successStatus: 201,
    successDescription: 'Provisioned Gateway Response',
  })
  .input(
    v.object({
      site_id: v.string(),
      gateway: v.optional(GatewayCreateSchema),
      issue_token: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
          ),
        ),
      ),
    }),
  )
  .output(GatewayProvisionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdGatewaysGatewayIdTokenRotate = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/gateways/{gateway_id}/token/rotate',
    tags: ['Gateway Tokens'],
    summary: 'Rotate a single-owner Gateway Token',
    description:
      "Mints a replacement token for the gateway. A current token the gateway has connected with keeps working until the gateway first connects with the replacement or 4 hours elapse, whichever comes first; a token no gateway has ever connected with is replaced immediately. Rotating again before the gateway picks up the replacement replaces only the pending token and never invalidates the one in use. Once the replacement is confirmed the previous token is deleted - rolling the gateway's configuration back to it will strand the gateway.",
    successStatus: 201,
    successDescription: 'New Token Response',
  })
  .input(v.object({ site_id: v.string(), gateway_id: v.string() }))
  .output(GatewayTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdGatewaysGatewayIdToken = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/gateways/{gateway_id}/token',
    tags: ['Gateway Tokens'],
    summary: 'Create a single-owner Gateway Token',
    description:
      'Creates a token bound to a single gateway. At most one active token can exist per gateway; if one already exists, this returns 409 Conflict - rotate the token or delete it first instead.',
    successStatus: 201,
    successDescription: 'New Token Response',
  })
  .input(v.object({ site_id: v.string(), gateway_id: v.string() }))
  .output(GatewayTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
