import { initTRPC, TRPCError } from '@trpc/server'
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
          .meta({
            description: 'The revision of the policy that the agent is currently running.\n',
          })
          .exactOptional(),
        upgrade: UpgradeInformationSchema.exactOptional(),
      }),
    )
    .output(CheckinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdAcks: t.procedure
    .input(
      z.object({
        id: z.string(),
        events: z.array(
          z.union([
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
    .input(z.object({ id: z.string(), sha2: z.string() }))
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
      z.object({
        id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
        chunkNum: z.int().meta({ examples: [3] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetUploadsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFleetFileId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
        source: z
          .string()
          .meta({ examples: ['archive'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentsUpgradesMajorMinorPatchPgpPublicKey: t.procedure
    .input(z.object({ major: z.int(), minor: z.int(), patch: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdAuditUnenroll: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
