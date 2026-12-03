import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CollectionResponsePipelineNoPagingSchema,
  CollectionResponsePipelineStageNoPagingSchema,
  CollectionResponsePublicAuditInfoNoPagingSchema,
  PipelineSchema,
  PipelineStageInputSchema,
  PipelineStageSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmPipelines202609ObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePipelineNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelines202609ObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'The order for displaying this pipeline. If two pipelines have a matching `displayOrder`, they will be sorted alphabetically by label.',
            jsonSchemaExamples: [null],
          }),
          label: Schema.String.annotate({
            description: "A unique label used to organize pipelines in HubSpot's UI",
            jsonSchemaExamples: [null],
          }),
          pipelineId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          stages: Schema.Array(PipelineStageInputSchema).annotate({
            description: 'Pipeline stage inputs used to create the new or replacement pipeline.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelines202609ObjectTypePipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          validateDealStageUsagesBeforeDelete: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          validateReferencesBeforeDelete: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [null],
          }),
          label: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stages: Schema.Array(PipelineStageInputSchema).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelines202609ObjectTypePipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          validateDealStageUsagesBeforeDelete: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          validateReferencesBeforeDelete: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelines202609ObjectTypePipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          validateDealStageUsagesBeforeDelete: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          validateReferencesBeforeDelete: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the pipeline is archived. This property should only be provided when restoring an archived pipeline. If it's provided in any other call, the request will fail and a `400 Bad Request` will be returned.",
              jsonSchemaExamples: [null],
            }),
          ),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineIdAudit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicAuditInfoNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineIdStages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePipelineStageNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelines202609ObjectTypePipelineIdStages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [null],
          }),
          label: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'A JSON object containing properties that are not present on all object pipelines.\n\nFor `deals` pipelines, the `probability` field is required (`{ "probability": 0.5 }`), and represents the likelihood a deal will close. Possible values are between 0.0 and 1.0 in increments of 0.1.\n\nFor `tickets` pipelines, the `ticketState` field is optional (`{ "ticketState": "OPEN" }`), and represents whether the ticket remains open or has been closed by a member of your Support team. Possible values are `OPEN` or `CLOSED`.',
            jsonSchemaExamples: [null],
          }),
          stageId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineIdStagesStageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelines202609ObjectTypePipelineIdStagesStageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [null],
          }),
          label: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelines202609ObjectTypePipelineIdStagesStageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelines202609ObjectTypePipelineIdStagesStageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the pipeline is archived.',
              jsonSchemaExamples: [null],
            }),
          ),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A label used to organize pipeline stages in HubSpot's UI. Each pipeline stage's label must be unique within that pipeline.",
              jsonSchemaExamples: [null],
            }),
          ),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAudit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicAuditInfoNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
