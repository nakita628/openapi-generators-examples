import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttributeCategorySchema,
  AttributeCommentSchema,
  AttributeValueSchema,
  DisableCorrelationFlagSchema,
  DistributionLevelIdSchema,
  EventIdSchema,
  ExtendedObjectSchema,
  ObjectIdSchema,
  ObjectRelationSchema,
  ObjectRestSearchFilterSchema,
  ObjectRestSearchListSchema,
  ObjectSchema,
  ObjectTemplateIdSchema,
  ToIDSSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const objectsRouter = t.router({
  postObjectsRestsearch: t.procedure
    .input(Schema.toStandardSchemaV1(ObjectRestSearchFilterSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ response: Schema.optionalKey(Schema.Array(ObjectRestSearchListSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsAddEventIdObjectTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          objectTemplateId: Schema.Union([ObjectTemplateIdSchema, UUIDSchema]),
          Attribute: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                category: Schema.optionalKey(AttributeCategorySchema),
                value: Schema.optionalKey(AttributeValueSchema),
                to_ids: Schema.optionalKey(ToIDSSchema),
                disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
                distribution: Schema.optionalKey(DistributionLevelIdSchema),
                comment: Schema.optionalKey(AttributeCommentSchema),
                object_relation: Schema.optionalKey(ObjectRelationSchema),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ Object: Schema.optionalKey(ObjectSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsViewObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.Union([ObjectIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Object: Schema.optionalKey(ExtendedObjectSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsDeleteObjectIdHardDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.Union([ObjectIdSchema, UUIDSchema]),
          hardDelete: Schema.Literals(['0', '1']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Object deleted'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Object deleted'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/objects/delete/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
