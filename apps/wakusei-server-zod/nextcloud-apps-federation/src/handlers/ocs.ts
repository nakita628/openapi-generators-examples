import { os } from '@orpc/server'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

export const getOcsV2PhpAppsFederationApiV1SharedSecret = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/federation/api/v1/shared-secret',
    tags: ['ocs_authapi'],
    summary: 'Create shared secret and return it, for legacy end-points',
    successDescription: 'Shared secret returned',
  })
  .input(z.object({ url: z.string(), token: z.string() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ sharedSecret: z.string() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFederationApiV1RequestSharedSecret = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/federation/api/v1/request-shared-secret',
    tags: ['ocs_authapi'],
    summary: 'Request received to ask remote server for a shared secret, for legacy end-points',
    successDescription: 'Shared secret requested successfully',
  })
  .input(
    z.object({
      url: z.string().meta({ description: 'URL of the server' }),
      token: z.string().meta({ description: 'Token of the server' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudSharedSecret = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/shared-secret',
    tags: ['ocs_authapi'],
    summary: 'Create shared secret and return it',
    successDescription: 'Shared secret returned',
  })
  .input(z.object({ url: z.string(), token: z.string() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ sharedSecret: z.string() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCloudSharedSecret = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/cloud/shared-secret',
    tags: ['ocs_authapi'],
    summary: 'Request received to ask remote server for a shared secret',
    successDescription: 'Shared secret requested successfully',
  })
  .input(
    z.object({
      url: z.string().meta({ description: 'URL of the server' }),
      token: z.string().meta({ description: 'Token of the server' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFederationTrustedServers = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/federation/trusted-servers',
    tags: ['settings'],
    summary: 'List all trusted servers',
    description: 'This endpoint requires admin access',
    successDescription: 'List of trusted servers',
  })
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.array(
          z.object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            status: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            url: z.string(),
          }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFederationTrustedServers = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/federation/trusted-servers',
    tags: ['settings'],
    summary: 'Add server to the list of trusted Nextcloud servers',
    description: 'This endpoint requires admin access',
    successDescription: 'Server added successfully',
  })
  .input(z.object({ url: z.string().meta({ description: 'The URL of the server to add' }) }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          message: z.string(),
          url: z.string(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFederationTrustedServersId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/federation/trusted-servers/{id}',
    tags: ['settings'],
    summary: 'Add server to the list of trusted Nextcloud servers',
    description: 'This endpoint requires admin access',
    successDescription: 'Server removed successfully',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
