import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttachmentCompactSchema,
  AttachmentResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachmentsAttachmentGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'connected_to_app',
                'created_at',
                'download_url',
                'host',
                'name',
                'parent',
                'parent.created_by',
                'parent.name',
                'parent.resource_subtype',
                'permanent_url',
                'resource_subtype',
                'size',
                'view_url',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AttachmentResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsAttachmentGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'connected_to_app',
                'created_at',
                'download_url',
                'host',
                'name',
                'offset',
                'parent',
                'parent.created_by',
                'parent.name',
                'parent.resource_subtype',
                'path',
                'permanent_url',
                'resource_subtype',
                'size',
                'uri',
                'view_url',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(AttachmentCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'connected_to_app',
                'created_at',
                'download_url',
                'host',
                'name',
                'parent',
                'parent.created_by',
                'parent.name',
                'parent.resource_subtype',
                'permanent_url',
                'resource_subtype',
                'size',
                'view_url',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AttachmentResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
