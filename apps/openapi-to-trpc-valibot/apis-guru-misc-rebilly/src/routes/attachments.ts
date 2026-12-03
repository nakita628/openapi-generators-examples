import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
          q: v.string(),
          expand: v.string(),
          fields: v.string(),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(v.array(AttachmentSchema))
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
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttachmentsId: t.procedure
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
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Creation date/time.')),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
