import { os } from '@orpc/server'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

export const getOcsV2PhpAppsFederationApiV1SharedSecret = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/federation/api/v1/shared-secret',
    tags: ['ocs_authapi'],
    summary: 'Create shared secret and return it, for legacy end-points',
    successDescription: 'Shared secret returned',
  })
  .input(v.object({ url: v.string(), token: v.string() }))
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ sharedSecret: v.string() }) }),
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
    v.object({
      url: v.pipe(v.string(), v.description('URL of the server')),
      token: v.pipe(v.string(), v.description('Token of the server')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudSharedSecret = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/shared-secret',
    tags: ['ocs_authapi'],
    summary: 'Create shared secret and return it',
    successDescription: 'Shared secret returned',
  })
  .input(v.object({ url: v.string(), token: v.string() }))
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ sharedSecret: v.string() }) }),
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
    v.object({
      url: v.pipe(v.string(), v.description('URL of the server')),
      token: v.pipe(v.string(), v.description('Token of the server')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.array(
          v.object({
            id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            status: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            url: v.string(),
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
  .input(v.object({ url: v.pipe(v.string(), v.description('The URL of the server to add')) }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          message: v.string(),
          url: v.string(),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64' }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
