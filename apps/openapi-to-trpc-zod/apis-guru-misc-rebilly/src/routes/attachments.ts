import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentResourceLinkSchema,
  AttachmentSchema,
  FileEmbedSchema,
  FileLinkSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
} from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachments: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
        expand: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachments: t.procedure
    .input(AttachmentSchema)
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttachmentsId: t.procedure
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
        description: z
          .string()
          .meta({ description: 'The Attachment description.' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
