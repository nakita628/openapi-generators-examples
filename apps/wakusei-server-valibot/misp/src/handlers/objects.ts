import { os } from '@orpc/server'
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
  .output(v.partial(v.object({ response: v.array(ObjectRestSearchListSchema) })))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsViewObjectId = os
  .route({
    method: 'GET',
    path: '/objects/view/{objectId}',
    tags: ['Objects'],
    summary: 'Get object by ID',
    successDescription: 'Extended object response',
  })
  .input(v.object({ objectId: v.union([ObjectIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ Object: ExtendedObjectSchema })))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
