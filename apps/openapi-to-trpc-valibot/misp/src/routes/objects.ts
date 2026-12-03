import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(ObjectRestSearchFilterSchema)
    .output(v.partial(v.object({ response: v.array(ObjectRestSearchListSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsAddEventIdObjectTemplateId: t.procedure
    .input(
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        objectTemplateId: v.union([ObjectTemplateIdSchema, UUIDSchema]),
        Attribute: v.optional(
          v.array(
            v.partial(
              v.object({
                category: AttributeCategorySchema,
                value: AttributeValueSchema,
                to_ids: ToIDSSchema,
                disable_correlation: DisableCorrelationFlagSchema,
                distribution: DistributionLevelIdSchema,
                comment: AttributeCommentSchema,
                object_relation: ObjectRelationSchema,
              }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ Object: ObjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsViewObjectId: t.procedure
    .input(v.object({ objectId: v.union([ObjectIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Object: ExtendedObjectSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsDeleteObjectIdHardDelete: t.procedure
    .input(
      v.object({
        objectId: v.union([ObjectIdSchema, UUIDSchema]),
        hardDelete: v.picklist(['0', '1']),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/objects/delete/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
