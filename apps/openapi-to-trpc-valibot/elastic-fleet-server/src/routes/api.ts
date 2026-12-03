import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiStatus: t.procedure.output(StatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFleetAgentsEnroll: t.procedure
    .input(EnrollRequestSchema)
    .output(EnrollResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdCheckin: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdAcks: t.procedure
    .input(
      v.object({
        id: v.string(),
        events: v.array(
          v.union([
            GenericEventSchema,
            UpgradeEventSchema,
            DiagnosticsEventSchema,
            InputEventSchema,
          ]),
        ),
      }),
    )
    .output(AckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFleetArtifactsIdSha2: t.procedure
    .input(v.object({ id: v.string(), sha2: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetUploads: t.procedure
    .input(UploadBeginRequestSchema)
    .output(UploadBeginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFleetUploadsIdChunkNum: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] })),
        chunkNum: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetUploadsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFleetFileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] })),
        source: v.optional(v.pipe(v.string(), v.metadata({ examples: ['archive'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentsUpgradesMajorMinorPatchPgpPublicKey: t.procedure
    .input(
      v.object({
        major: v.pipe(v.number(), v.integer()),
        minor: v.pipe(v.number(), v.integer()),
        patch: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdAuditUnenroll: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
