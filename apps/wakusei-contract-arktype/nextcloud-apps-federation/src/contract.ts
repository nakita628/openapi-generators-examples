import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { OCSMetaSchema } from './components'

export const contract = {
  getOcsV2PhpAppsFederationApiV1SharedSecret: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/federation/api/v1/shared-secret',
      tags: ['ocs_authapi'],
      summary: 'Create shared secret and return it, for legacy end-points',
      successDescription: 'Shared secret returned',
    })
    .input(type({ url: type('string'), token: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ sharedSecret: 'string' }) }) })),
  postOcsV2PhpAppsFederationApiV1RequestSharedSecret: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/federation/api/v1/request-shared-secret',
      tags: ['ocs_authapi'],
      summary: 'Request received to ask remote server for a shared secret, for legacy end-points',
      successDescription: 'Shared secret requested successfully',
    })
    .input(
      type({
        url: type('string').describe('URL of the server'),
        token: type('string').describe('Token of the server'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  getOcsV2PhpCloudSharedSecret: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/cloud/shared-secret',
      tags: ['ocs_authapi'],
      summary: 'Create shared secret and return it',
      successDescription: 'Shared secret returned',
    })
    .input(type({ url: type('string'), token: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ sharedSecret: 'string' }) }) })),
  postOcsV2PhpCloudSharedSecret: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shared-secret',
      tags: ['ocs_authapi'],
      summary: 'Request received to ask remote server for a shared secret',
      successDescription: 'Shared secret requested successfully',
    })
    .input(
      type({
        url: type('string').describe('URL of the server'),
        token: type('string').describe('Token of the server'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  getOcsV2PhpAppsFederationTrustedServers: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/federation/trusted-servers',
      tags: ['settings'],
      summary: 'List all trusted servers',
      description: 'This endpoint requires admin access',
      successDescription: 'List of trusted servers',
    })
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(
            type({
              id: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              status: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              url: 'string',
            }),
          ).array(),
        }),
      }),
    ),
  postOcsV2PhpAppsFederationTrustedServers: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/federation/trusted-servers',
      tags: ['settings'],
      summary: 'Add server to the list of trusted Nextcloud servers',
      description: 'This endpoint requires admin access',
      successDescription: 'Server added successfully',
    })
    .input(type({ url: type('string').describe('The URL of the server to add') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            message: 'string',
            url: 'string',
          }),
        }),
      }),
    ),
  deleteOcsV2PhpAppsFederationTrustedServersId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/federation/trusted-servers/{id}',
      tags: ['settings'],
      summary: 'Add server to the list of trusted Nextcloud servers',
      description: 'This endpoint requires admin access',
      successDescription: 'Server removed successfully',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
      }),
    ),
}
