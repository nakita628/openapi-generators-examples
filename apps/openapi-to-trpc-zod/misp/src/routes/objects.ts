import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.object({ response: z.array(ObjectRestSearchListSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsAddEventIdObjectTemplateId: t.procedure
    .input(
      z.object({
        eventId: z.xor([EventIdSchema, UUIDSchema]),
        objectTemplateId: z.xor([ObjectTemplateIdSchema, UUIDSchema]),
        Attribute: z
          .array(
            z.object({
              category: AttributeCategorySchema.exactOptional(),
              value: AttributeValueSchema.exactOptional(),
              to_ids: ToIDSSchema.exactOptional(),
              disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
              distribution: DistributionLevelIdSchema.exactOptional(),
              comment: AttributeCommentSchema.exactOptional(),
              object_relation: ObjectRelationSchema.exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ Object: ObjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsViewObjectId: t.procedure
    .input(z.object({ objectId: z.xor([ObjectIdSchema, UUIDSchema]) }))
    .output(z.object({ Object: ExtendedObjectSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsDeleteObjectIdHardDelete: t.procedure
    .input(
      z.object({ objectId: z.xor([ObjectIdSchema, UUIDSchema]), hardDelete: z.enum(['0', '1']) }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Object deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Object deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/objects/delete/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
