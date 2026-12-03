import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CPUCountSchema,
  FromImageRegistrySchema,
  ListedSandboxSchema,
  LogLevelSchema,
  LogsDirectionSchema,
  MemoryMBSchema,
  NewSandboxV2Schema,
  OrderDirectionSchema,
  SandboxLogsV2ResponseSchema,
  SandboxSchema,
  SandboxStateSchema,
  TemplateSchema,
  TemplateStepSchema,
  TemplateUpdateResponseSchema,
  TemplateV2Schema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Sandboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metadata: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Array(SandboxStateSchema)),
          order: Schema.optionalKey(OrderDirectionSchema),
          startedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          template: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ListedSandboxSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Sandboxes: t.procedure
    .input(Schema.toStandardSchemaV1(NewSandboxV2Schema))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SandboxesSandboxIDLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          cursor: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          direction: Schema.optionalKey(LogsDirectionSchema),
          level: Schema.optionalKey(LogLevelSchema),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxLogsV2ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SandboxesSandboxIDConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({
              description:
                'Timeout in seconds from the current time after which the sandbox should expire',
            }),
          memory: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
            }),
          ),
          memoryMB: Schema.optionalKey(
            MemoryMBSchema.annotate({
              description:
                "Memory for the sandbox in MiB when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB. A sandbox that is already running keeps its size and the field is ignored. For a paused sandbox, a size the snapshot or the team cannot take is refused with 400; a size it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's memoryMB reports the size the sandbox runs with.",
            }),
          ),
          cpuCount: Schema.optionalKey(
            CPUCountSchema.annotate({
              description:
                "Online vCPU target for the sandbox when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the snapshot's cpuCount; for a resizable template (one with maxCpuCount) that count is lowered to the team's vCPU limit when above it. A requested count is at most the template's maxCpuCount (fixed-size templates accept only their cpuCount) and the team's vCPU limit, and is refused when resizable templates are not enabled for the team. Like memoryMB: a sandbox that is already running keeps its count and the field is ignored. For a paused sandbox, a count the snapshot or the team cannot take is refused with 400; a count it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's cpuCount reports the count the sandbox runs with.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Templates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TemplatesTemplateIDBuildsBuildID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          buildID: Schema.String,
          fromImage: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Image to use as a base for the template build' }),
          ),
          fromTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Template to use as a base for the template build' }),
          ),
          fromImageRegistry: Schema.optionalKey(FromImageRegistrySchema),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether the whole build should be forced to run regardless of the cache',
          }),
          steps: Schema.Array(TemplateStepSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'List of steps to execute in the template build' }),
          startCmd: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Start command to execute in the template after the build',
            }),
          ),
          readyCmd: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Ready check command to execute in the template after the build',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TemplatesTemplateID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })))
    .output(Schema.toStandardSchemaV1(TemplateV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2TemplatesTemplateID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the template is public or only accessible by the team',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
