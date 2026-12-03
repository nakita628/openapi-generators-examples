import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
  getApiStatus: t.procedure.output(Schema.toStandardSchemaV1(StatusResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFleetAgentsEnroll: t.procedure
    .input(Schema.toStandardSchemaV1(EnrollRequestSchema))
    .output(Schema.toStandardSchemaV1(EnrollResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdCheckin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.Literals([
            'online',
            'error',
            'degraded',
            'starting',
            'disconnected',
          ]).annotate({
            description: 'The agent state, inferred from agent control protocol states.',
          }),
          message: Schema.String.annotate({
            description:
              'State message, may be overridden or use the error message of a failing component.',
          }),
          ack_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
            }),
          ),
          local_metadata: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
            }),
          ),
          components: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
            }),
          ),
          poll_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ).annotate({
              description:
                "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
            }),
          ),
          upgrade_details: Schema.optionalKey(UpgradeDetailsSchema),
          agent_policy_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the policy that the agent is currently running.\n',
            }),
          ),
          policy_revision_idx: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The revision of the policy that the agent is currently running.\n',
              }),
          ),
          upgrade: Schema.optionalKey(UpgradeInformationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckinResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdAcks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          events: Schema.Array(
            Schema.Union([
              GenericEventSchema,
              UpgradeEventSchema,
              DiagnosticsEventSchema,
              InputEventSchema,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFleetArtifactsIdSha2: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, sha2: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetUploads: t.procedure
    .input(Schema.toStandardSchemaV1(UploadBeginRequestSchema))
    .output(Schema.toStandardSchemaV1(UploadBeginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFleetUploadsIdChunkNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'],
          }),
          chunkNum: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetUploadsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'],
          }),
          transithash: Schema.Struct({
            sha256: Schema.String.annotate({
              description: 'SHA256 hash',
              jsonSchemaExamples: [
                '83810fdc61c44290778c212d7829d0c3f0232e81bd551d3943998a920025d14f',
              ],
            }),
          }).annotate({
            description:
              'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFleetFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'],
          }),
          source: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['archive'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentsUpgradesMajorMinorPatchPgpPublicKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          major: Schema.Number.check(Schema.isInt()),
          minor: Schema.Number.check(Schema.isInt()),
          patch: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdAuditUnenroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          reason: Schema.Literals(['uninstall', 'orphaned', 'key_revoked', 'migrated']).annotate({
            description: 'The unenroll reason',
            jsonSchemaExamples: ['uninstall'],
          }),
          timestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
