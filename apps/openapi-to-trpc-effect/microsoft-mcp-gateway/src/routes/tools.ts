import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ToolDataSchema, ToolDefinitionSchema, ToolResourceSchema } from '../components'

const t = initTRPC.create()

export const toolsRouter = t.router({
  getTools: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ToolResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTools: t.procedure
    .input(Schema.toStandardSchemaV1(ToolDataSchema))
    .output(Schema.toStandardSchemaV1(ToolResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ToolResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putToolsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageName: Schema.String.annotate({
            description: 'Container image name for the tool server',
          }),
          imageVersion: Schema.String.annotate({ description: 'Container image version/tag' }),
          toolDefinition: ToolDefinitionSchema,
          environmentVariables: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Environment variables for the tool server',
            }),
          ),
          replicaCount: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Number of replicas for the tool server' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable description of the tool' }),
          ),
          useWorkloadIdentity: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ToolResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsNameStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readyReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updatedReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          availableReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          image: Schema.optionalKey(Schema.String),
          replicaStatus: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsNameLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          instance: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
