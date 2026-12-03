import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(AttachmentSchema))
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          _embedded: Schema.optionalKey(
            Schema.Array(Schema.Union([FileEmbedSchema]))
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Any embedded objects available that are requested by the `expand` querystring parameter.',
                readOnly: true,
              }),
          ),
          _links: Schema.optionalKey(
            Schema.Array(
              Schema.Union([SelfLinkSchema, FileLinkSchema, AttachmentResourceLinkSchema]),
            )
              .check(Schema.isMinLength(3))
              .annotate({ description: 'The links related to resource.', readOnly: true }),
          ),
          createdTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'Creation date/time.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Attachment description.' }),
          ),
          fileId: Schema.String.annotate({ description: 'Linked File object id.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Original Attachment name.' }),
          ),
          relatedId: Schema.String.annotate({ description: 'Linked object Id.' }),
          relatedType: Schema.Literals([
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
          ]).annotate({ description: 'Linked object type.' }),
          updatedTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'Latest update date/time.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
