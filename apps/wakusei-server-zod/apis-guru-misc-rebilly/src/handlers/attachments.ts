import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      q: z.string().exactOptional(),
      expand: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AttachmentSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _embedded: z
        .array(z.union([FileEmbedSchema]))
        .min(1)
        .meta({
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        })
        .exactOptional(),
      _links: z
        .array(z.union([SelfLinkSchema, FileLinkSchema, AttachmentResourceLinkSchema]))
        .min(3)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      createdTime: ServerTimestampSchema.meta({
        description: 'Creation date/time.',
      }).exactOptional(),
      description: z.string().meta({ description: 'The Attachment description.' }).exactOptional(),
      fileId: z.string().meta({ description: 'Linked File object id.' }),
      name: z.string().meta({ description: 'The Original Attachment name.' }).exactOptional(),
      relatedId: z.string().meta({ description: 'Linked object Id.' }),
      relatedType: z
        .enum([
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
        ])
        .meta({ description: 'Linked object type.' }),
      updatedTime: ServerTimestampSchema.meta({
        description: 'Latest update date/time.',
      }).exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
