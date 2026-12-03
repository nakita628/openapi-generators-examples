import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociationRecordLimitResponseSchema,
  CalculatedPropertyLimitResponseSchema,
  CollectionResponseAssociationLabelLimitResponseNoPagingSchema,
  CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema,
  CustomObjectLimitResponseSchema,
  CustomPropertyLimitResponseSchema,
  PipelineLimitResponseSchema,
  RecordLimitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmLimits202609AssociationsLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectTypeId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          toObjectTypeId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(CollectionResponseAssociationLabelLimitResponseNoPagingSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFrom: t.procedure
    .output(
      Schema.toStandardSchemaV1(CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fromObjectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationRecordLimitResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609CalculatedProperties: t.procedure
    .output(Schema.toStandardSchemaV1(CalculatedPropertyLimitResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609CustomObjectTypes: t.procedure
    .output(Schema.toStandardSchemaV1(CustomObjectLimitResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609CustomProperties: t.procedure
    .output(Schema.toStandardSchemaV1(CustomPropertyLimitResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609Pipelines: t.procedure
    .output(Schema.toStandardSchemaV1(PipelineLimitResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609Records: t.procedure
    .output(Schema.toStandardSchemaV1(RecordLimitResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
