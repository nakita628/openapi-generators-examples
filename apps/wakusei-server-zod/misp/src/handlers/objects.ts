import { os } from '@orpc/server'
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

export const postObjectsRestsearch = os
  .route({
    method: 'POST',
    path: '/objects/restsearch',
    tags: ['Objects'],
    summary: '[restSearch] Get a filtered and paginated list of objects',
    description: '**This is the recommended endpoint for searching objects.**\n',
    successDescription: 'Rest search objects response',
  })
  .input(ObjectRestSearchFilterSchema)
  .output(z.object({ response: z.array(ObjectRestSearchListSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postObjectsAddEventIdObjectTemplateId = os
  .route({
    method: 'POST',
    path: '/objects/add/{eventId}/{objectTemplateId}',
    tags: ['Objects'],
    summary: 'Add an object to an event',
    successDescription: 'Object response',
  })
  .input(
    z.object({
      eventId: z.union([EventIdSchema, UUIDSchema]),
      objectTemplateId: z.union([ObjectTemplateIdSchema, UUIDSchema]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsViewObjectId = os
  .route({
    method: 'GET',
    path: '/objects/view/{objectId}',
    tags: ['Objects'],
    summary: 'Get object by ID',
    successDescription: 'Extended object response',
  })
  .input(z.object({ objectId: z.union([ObjectIdSchema, UUIDSchema]) }))
  .output(z.object({ Object: ExtendedObjectSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteObjectsDeleteObjectIdHardDelete = os
  .route({
    method: 'DELETE',
    path: '/objects/delete/{objectId}/{hardDelete}',
    tags: ['Objects'],
    summary: 'Delete object',
    successDescription: 'Delete object response',
  })
  .input(
    z.object({ objectId: z.union([ObjectIdSchema, UUIDSchema]), hardDelete: z.enum(['0', '1']) }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
