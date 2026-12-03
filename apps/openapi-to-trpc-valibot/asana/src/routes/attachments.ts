import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        attachment_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(v.partial(v.object({ data: AttachmentResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsAttachmentGid: t.procedure
    .input(v.object({ attachment_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachments: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        parent: v.string(),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(
      v.partial(v.object({ data: v.array(AttachmentCompactSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachments: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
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
        }),
      ),
    )
    .output(v.partial(v.object({ data: AttachmentResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
