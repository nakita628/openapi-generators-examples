import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ site_id: z.string(), id: z.string() }))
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
  .input(z.object({ site_id: z.string(), id: z.string(), gateway: GatewayUpdateSchema }))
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
  .input(z.object({ site_id: z.string(), id: z.string() }))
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
  .input(z.object({ site_id: z.string(), id: z.string(), gateway: GatewayUpdateSchema }))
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
  .input(z.object({ site_id: z.string(), id: z.string() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      site: z.object({
        name: z
          .string()
          .meta({ description: 'Site Name', examples: ['vpc-us-east'] })
          .exactOptional(),
      }),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      site: z.object({
        name: z
          .string()
          .meta({ description: 'Site Name', examples: ['vpc-us-east'] })
          .exactOptional(),
      }),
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
  .input(z.object({ site_id: z.string() }))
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
  .input(z.object({ site_id: z.string() }))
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
    z.object({
      site_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ipv4: z.string().exactOptional(),
      ipv6: z.string().exactOptional(),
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
    z.object({
      site_id: z.string(),
      gateway: GatewayCreateSchema.exactOptional(),
      issue_token: z
        .boolean()
        .default(true)
        .meta({
          description:
            "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
        })
        .exactOptional(),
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
  .input(z.object({ site_id: z.string(), gateway_id: z.string() }))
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
  .input(z.object({ site_id: z.string(), gateway_id: z.string() }))
  .output(GatewayTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
