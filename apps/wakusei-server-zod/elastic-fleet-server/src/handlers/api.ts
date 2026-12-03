import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string(),
      status: z
        .enum(['online', 'error', 'degraded', 'starting', 'disconnected'])
        .meta({ description: 'The agent state, inferred from agent control protocol states.' }),
      message: z
        .string()
        .meta({
          description:
            'State message, may be overridden or use the error message of a failing component.',
        }),
      ack_token: z
        .string()
        .meta({
          description:
            'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
        })
        .exactOptional(),
      local_metadata: z
        .string()
        .meta({
          description:
            'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
        })
        .exactOptional(),
      components: z
        .string()
        .meta({
          description:
            'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
        })
        .exactOptional(),
      poll_timeout: z.iso
        .duration()
        .meta({
          description:
            "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
        })
        .exactOptional(),
      upgrade_details: UpgradeDetailsSchema.exactOptional(),
      agent_policy_id: z
        .string()
        .meta({ description: 'The ID of the policy that the agent is currently running.\n' })
        .exactOptional(),
      policy_revision_idx: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The revision of the policy that the agent is currently running.\n' })
        .exactOptional(),
      upgrade: UpgradeInformationSchema.exactOptional(),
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
    z.object({
      id: z.string(),
      events: z.array(
        z.union([GenericEventSchema, UpgradeEventSchema, DiagnosticsEventSchema, InputEventSchema]),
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
  .input(z.object({ id: z.string(), sha2: z.string() }))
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
    z.object({
      id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
      chunkNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [3] }),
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
    z.object({
      id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
      transithash: z
        .object({
          sha256: z
            .string()
            .meta({
              description: 'SHA256 hash',
              examples: ['83810fdc61c44290778c212d7829d0c3f0232e81bd551d3943998a920025d14f'],
            }),
        })
        .meta({
          description:
            'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
        }),
    }),
  )
  .output(
    z.object({
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
      source: z
        .string()
        .meta({ examples: ['archive'] })
        .exactOptional(),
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
    z.object({
      major: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      minor: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      patch: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.string(),
      reason: z
        .enum(['uninstall', 'orphaned', 'key_revoked', 'migrated'])
        .meta({ description: 'The unenroll reason', examples: ['uninstall'] }),
      timestamp: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
