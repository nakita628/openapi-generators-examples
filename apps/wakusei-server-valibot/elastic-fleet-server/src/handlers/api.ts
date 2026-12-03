import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AckResponseSchema,
  CheckinResponseSchema,
  DiagnosticsEventSchema,
  EnrollRequestSchema,
  EnrollResponseSchema,
  GenericEventSchema,
  InputEventSchema,
  StatusResponseSchema,
  UpgradeDetailsSchema,
  UpgradeEventSchema,
  UpgradeInformationSchema,
  UploadBeginRequestSchema,
  UploadBeginResponseSchema,
} from '../components'

export const getApiStatus = os
  .route({
    method: 'GET',
    path: '/api/status',
    description:
      'Return the fleet-server status.\nThe status code will either be 200 if healthy, or 503 if not.\nService is considered healthy if it has access to Elasticsearch, but the policies index\ndoes not exist. This is equivalent to a deployment without any policy.\nAuthentication for this endpoint is optional, if not provided a shorter response body is returned.\n',
    successDescription: 'Healthy fleet-server response.',
  })
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFleetAgentsEnroll = os
  .route({
    method: 'POST',
    path: '/api/fleet/agents/enroll',
    description:
      'Enroll a new agent to fleet-server. The agent is enrolled in the policy encoded in the apiKey used.',
    successDescription: 'Agent enrolled successfully.',
  })
  .input(EnrollRequestSchema)
  .output(EnrollResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFleetAgentsIdCheckin = os
  .route({
    method: 'POST',
    path: '/api/fleet/agents/{id}/checkin',
    description:
      "The agent checkin endpoint.\nClients will long-poll this endpoint.\nA client may inform fleet-server of it's long-poll timeout in the request body.\nThe fleet-server will return a response if there is a new action for the agent, or if the polling timeout is reached.\nThe fleet-server may also use some jitter to offset the polling timeout, if specified a random amount of the jitter value may be subtracted from the polling timeout.\nThe fleet-sever polling timeout is short-circuited in cases of heavy load where setting up the checkin (ensuring the API key is authed etc) takes longer then the timeout value.\nFleet-server sets the poll timeout to 5m by default (with a 10m write timeout), for these values we assume that elastic-agent's request timeout is set to 10m and the cloud-proxy's timeout is longer than 10m.\n",
    successDescription: 'Agent checkin successful. May include actions.',
  })
  .input(
    v.object({
      id: v.string(),
      status: v.pipe(
        v.picklist(['online', 'error', 'degraded', 'starting', 'disconnected']),
        v.description('The agent state, inferred from agent control protocol states.'),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'State message, may be overridden or use the error message of a failing component.',
        ),
      ),
      ack_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
          ),
        ),
      ),
      local_metadata: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
          ),
        ),
      ),
      components: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
          ),
        ),
      ),
      poll_timeout: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ),
          v.description(
            "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
          ),
        ),
      ),
      upgrade_details: v.optional(UpgradeDetailsSchema),
      agent_policy_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the policy that the agent is currently running.\n'),
        ),
      ),
      policy_revision_idx: v.optional(
        v.pipe(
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
          v.description('The revision of the policy that the agent is currently running.\n'),
        ),
      ),
      upgrade: v.optional(UpgradeInformationSchema),
    }),
  )
  .output(CheckinResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFleetAgentsIdAcks = os
  .route({
    method: 'POST',
    path: '/api/fleet/agents/{id}/acks',
    description:
      'The endpoint that an agent uses to acknowledge (and inform fleet-server) of events that it has recieved/executed.\nA single action may have multiple different events associated with it.\nAlso an action may not have any acks associated with it.\n\nNote that using this endpoint for an `UPGRADE` action is deprecated behaviour.\n`UPGRADE` status should use the `upgrade_details` attribute of the checkin request body.\n',
    successDescription: 'Agent ack successfully received.',
  })
  .input(
    v.object({
      id: v.string(),
      events: v.array(
        v.union([GenericEventSchema, UpgradeEventSchema, DiagnosticsEventSchema, InputEventSchema]),
      ),
    }),
  )
  .output(AckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFleetArtifactsIdSha2 = os
  .route({
    method: 'GET',
    path: '/api/fleet/artifacts/{id}/{sha2}',
    description: 'The route to retrieve an artifact from Elasticsearch.',
    successDescription: 'The artifact retrieved from ES.',
  })
  .input(v.object({ id: v.string(), sha2: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFleetUploads = os
  .route({
    method: 'POST',
    path: '/api/fleet/uploads',
    summary: 'Initiate a file upload process',
    successDescription: 'Information about the upload procedure',
  })
  .input(UploadBeginRequestSchema)
  .output(UploadBeginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiFleetUploadsIdChunkNum = os
  .route({
    method: 'PUT',
    path: '/api/fleet/uploads/{id}/{chunkNum}',
    summary: 'Upload a section of file data',
    description:
      'Upload portions of the intended file in a piecewise fashion. Chunks may be uploaded in any order, and may be uploaded in parallel. The body is the raw contents of the file at the given position matching the chunk number. The body must be the exact chunk size returned from the upload initiation response. All chunks must be this size except for the final one, which is naturally the file remainder.',
    successDescription: 'Successful chunk upload',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] })),
      chunkNum: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [3] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFleetUploadsId = os
  .route({
    method: 'POST',
    path: '/api/fleet/uploads/{id}',
    summary: 'Complete a file upload process',
    successDescription: 'success response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] })),
      transithash: v.pipe(
        v.object({
          sha256: v.pipe(
            v.string(),
            v.description('SHA256 hash'),
            v.metadata({
              examples: ['83810fdc61c44290778c212d7829d0c3f0232e81bd551d3943998a920025d14f'],
            }),
          ),
        }),
        v.description(
          'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFleetFileId = os
  .route({
    method: 'GET',
    path: '/api/fleet/file/{id}',
    summary: 'retrieve stored file for integration',
    description:
      'Stream out file contents to an agent or integration, provided there is a matching and authorized file stored in elasticsearch.',
    successDescription: 'File Contents.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] })),
      source: v.optional(v.pipe(v.string(), v.metadata({ examples: ['archive'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAgentsUpgradesMajorMinorPatchPgpPublicKey = os
  .route({
    method: 'GET',
    path: '/api/agents/upgrades/{major}.{minor}.{patch}/pgp-public-key',
    summary: "retrieve a PGP key from the fleet-server's local storage.",
    description:
      "Get a PGP key that can be used to verify agent upgrades. Key is stored on (fleet-server's) disk.",
    successDescription: 'The PGP key bytes.',
  })
  .input(
    v.object({
      major: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      minor: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFleetAgentsIdAuditUnenroll = os
  .route({
    method: 'POST',
    path: '/api/fleet/agents/{id}/audit/unenroll',
    summary: 'Annotate an agent with unenroll attributes.',
    description:
      'Annotate an agent with unenroll attributes so the UI will show it as uninstalled or orphaned instead of offline.\nAPI keys for an agent that is annotated will not be revoked by fleet-server.\nIf an agent checks in after the unenroll attributes are set, the attributes will be removed from the agent document.\n',
    successDescription: 'Audit attributes set in agent document.',
  })
  .input(
    v.object({
      id: v.string(),
      reason: v.pipe(
        v.picklist(['uninstall', 'orphaned', 'key_revoked', 'migrated']),
        v.description('The unenroll reason'),
        v.metadata({ examples: ['uninstall'] }),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
