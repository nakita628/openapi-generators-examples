import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { JsonWebKeySetSchema, RuleSchema } from './components'

export const contract = {
  getWellKnownJwksJson: oc
    .route({
      method: 'GET',
      path: '/.well-known/jwks.json',
      tags: ['api'],
      summary: 'Lists Cryptographic Keys',
      description:
        'This endpoint returns cryptographic keys that are required to, for example, verify signatures of ID Tokens.',
      successDescription: 'jsonWebKeySet',
    })
    .output(JsonWebKeySetSchema),
  getDecisions: oc.route({
    method: 'GET',
    path: '/decisions',
    tags: ['api'],
    summary: 'Access Control Decision API',
    description:
      "> This endpoint works with all HTTP Methods (GET, POST, PUT, ...) and matches every path prefixed with /decisions.\n\nThis endpoint mirrors the proxy capability of ORY Oathkeeper's proxy functionality but instead of forwarding the\nrequest to the upstream server, returns 200 (request should be allowed), 401 (unauthorized), or 403 (forbidden)\nstatus codes. This endpoint can be used to integrate with other API Proxies like Ambassador, Kong, Envoy, and many more.",
    successDescription: 'An empty response',
  }),
  getHealthAlive: oc
    .route({
      method: 'GET',
      path: '/health/alive',
      tags: ['metadata'],
      summary: 'Check HTTP Server Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Ory Oathkeeper is ready to accept connections.',
    })
    .output(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) })),
  getHealthReady: oc
    .route({
      method: 'GET',
      path: '/health/ready',
      tags: ['metadata'],
      summary: 'Check HTTP Server and Database Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Oathkeeper, the health status will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Ory Oathkeeper is ready to accept requests.',
    })
    .output(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) })),
  getRules: oc
    .route({
      method: 'GET',
      path: '/rules',
      tags: ['api'],
      summary: 'List All Rules',
      description:
        'This method returns an array of all rules that are stored in the backend. This is useful if you want to get a full\nview of what rules you have currently in place.',
      successDescription: 'A list of rules',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ format: 'int64', type: 'integer' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ format: 'int64', type: 'integer' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      }),
    )
    .output(v.array(RuleSchema)),
  getRulesId: oc
    .route({
      method: 'GET',
      path: '/rules/{id}',
      tags: ['api'],
      summary: 'Retrieve a Rule',
      description:
        'Use this method to retrieve a rule from the storage. If it does not exist you will receive a 404 error.',
      successDescription: 'A rule',
    })
    .input(v.object({ id: v.string() }))
    .output(RuleSchema),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['metadata'],
      summary: 'Return Running Software Version.',
      description:
        'This endpoint returns the version of Ory Oathkeeper.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the version will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Returns the Ory Oathkeeper version.',
    })
    .output(
      v.object({ version: v.pipe(v.string(), v.description('The version of Ory Oathkeeper.')) }),
    ),
}
