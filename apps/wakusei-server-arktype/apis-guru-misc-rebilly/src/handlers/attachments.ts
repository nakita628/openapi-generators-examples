import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'q?': type('string'),
      'expand?': type('string'),
      'fields?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(AttachmentSchema).array())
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
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_embedded?': type(type(FileEmbedSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        ),
      '_links?': type(
        type(
          type(type(SelfLinkSchema).or(FileLinkSchema)).or(AttachmentResourceLinkSchema),
        ).array(),
      )
        .and(type('unknown[] >= 3'))
        .describe('The links related to resource.'),
      'createdTime?': ServerTimestampSchema.describe('Creation date/time.'),
      'description?': type('string').describe('The Attachment description.'),
      fileId: type('string').describe('Linked File object id.'),
      'name?': type('string').describe('The Original Attachment name.'),
      relatedId: type('string').describe('Linked object Id.'),
      relatedType: type(
        "'customer' | 'dispute' | 'gateway-timeline-comment' | 'invoice' | 'organization' | 'payment' | 'plan' | 'product' | 'subscription' | 'transaction' | 'customer-timeline-comment' | 'transaction-timeline-comment' | 'order-timeline-comment'",
      ).describe('Linked object type.'),
      'updatedTime?': ServerTimestampSchema.describe('Latest update date/time.'),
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
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
