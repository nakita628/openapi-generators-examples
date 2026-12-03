import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ 'response?': type(ObjectRestSearchListSchema).array() }))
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
    type({
      eventId: type(EventIdSchema).or(UUIDSchema),
      objectTemplateId: type(ObjectTemplateIdSchema).or(UUIDSchema),
      'Attribute?': type(
        type({
          'category?': AttributeCategorySchema,
          'value?': AttributeValueSchema,
          'to_ids?': ToIDSSchema,
          'disable_correlation?': DisableCorrelationFlagSchema,
          'distribution?': DistributionLevelIdSchema,
          'comment?': AttributeCommentSchema,
          'object_relation?': ObjectRelationSchema,
        }),
      ).array(),
    }),
  )
  .output(type({ 'Object?': ObjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsViewObjectId = os
  .route({
    method: 'GET',
    path: '/objects/view/{objectId}',
    tags: ['Objects'],
    summary: 'Get object by ID',
    successDescription: 'Extended object response',
  })
  .input(type({ objectId: type(ObjectIdSchema).or(UUIDSchema) }))
  .output(type({ 'Object?': ExtendedObjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteObjectsDeleteObjectIdHardDelete = os
  .route({
    method: 'DELETE',
    path: '/objects/delete/{objectId}/{hardDelete}',
    tags: ['Objects'],
    summary: 'Delete object',
    successDescription: 'Delete object response',
  })
  .input(type({ objectId: type(ObjectIdSchema).or(UUIDSchema), hardDelete: type("'0' | '1'") }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
