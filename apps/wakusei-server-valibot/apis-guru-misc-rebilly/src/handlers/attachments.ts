import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AttachmentResourceLinkSchema,
  AttachmentSchema,
  FileEmbedSchema,
  FileLinkSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
} from '../components'

export const getAttachments = os
  .route({
    method: 'GET',
    path: '/attachments',
    tags: ['Files'],
    summary: 'Retrieve a list of Attachments',
    description:
      'Retrieve a list of attachments.\nYou may sort by the id, name, relatedId, relatedType, fileId, createdTime, and updatedTime.\n',
    successDescription: 'A list of Attachments was retrieved successfully.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      q: v.optional(v.string()),
      expand: v.optional(v.string()),
      fields: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(AttachmentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttachments = os
  .route({
    method: 'POST',
    path: '/attachments',
    tags: ['Files'],
    summary: 'Create an Attachment',
    description: 'Create an Attachment.\n',
    successStatus: 201,
    successDescription: 'Attachment was created.',
  })
  .input(AttachmentSchema)
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttachmentsId = os
  .route({
    method: 'GET',
    path: '/attachments/{id}',
    tags: ['Files'],
    summary: 'Retrieve an Attachment',
    description: 'Retrieve a Attachment with specified identifier string.\n',
    successDescription: 'Attachment was retrieved successfully.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAttachmentsId = os
  .route({
    method: 'PUT',
    path: '/attachments/{id}',
    tags: ['Files'],
    summary: 'Update the Attachment with predefined ID',
    description: 'Update the Attachment with predefined ID.\n',
    successDescription: 'Attachment was updated.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _embedded: v.optional(
        v.pipe(
          v.pipe(v.array(v.union([FileEmbedSchema])), v.minLength(1)),
          v.description(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      _links: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.union([SelfLinkSchema, FileLinkSchema, AttachmentResourceLinkSchema])),
            v.minLength(3),
          ),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Creation date/time.'))),
      description: v.optional(v.pipe(v.string(), v.description('The Attachment description.'))),
      fileId: v.pipe(v.string(), v.description('Linked File object id.')),
      name: v.optional(v.pipe(v.string(), v.description('The Original Attachment name.'))),
      relatedId: v.pipe(v.string(), v.description('Linked object Id.')),
      relatedType: v.pipe(
        v.picklist([
          'customer',
          'dispute',
          'gateway-timeline-comment',
          'invoice',
          'organization',
          'payment',
          'plan',
          'product',
          'subscription',
          'transaction',
          'customer-timeline-comment',
          'transaction-timeline-comment',
          'order-timeline-comment',
        ]),
        v.description('Linked object type.'),
      ),
      updatedTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('Latest update date/time.')),
      ),
    }),
  )
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttachmentsId = os
  .route({
    method: 'DELETE',
    path: '/attachments/{id}',
    tags: ['Files'],
    summary: 'Delete an Attachment',
    description: 'Delete the Attachment with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Attachment was deleted.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
