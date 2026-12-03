import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        attachment_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AttachmentResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsAttachmentGid: t.procedure
    .input(z.object({ attachment_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachments: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AttachmentCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachments: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AttachmentResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
