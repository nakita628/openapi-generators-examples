import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FileCreateFromInlineSchema,
  FileCreateFromUrlSchema,
  FileDownloadLinkSchema,
  FileSchema,
  PermalinkLinkSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SignedLinkLinkSchema,
} from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFiles: t.procedure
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
    .output(z.array(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure
    .input(z.xor([FileCreateFromInlineSchema, FileCreateFromUrlSchema]))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        _links: z
          .array(
            z.union([
              SelfLinkSchema,
              FileDownloadLinkSchema,
              SignedLinkLinkSchema,
              PermalinkLinkSchema,
            ]),
          )
          .min(3)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        createdTime: ServerTimestampSchema.meta({
          description: 'The upload date/time.',
        }).exactOptional(),
        description: z.string().meta({ description: 'The File description.' }).exactOptional(),
        extension: z.string().meta({ description: 'The File extension.' }).exactOptional(),
        height: z
          .int()
          .meta({ description: 'Image height, applicable to images only.', readOnly: true })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({
            description:
              'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
          })
          .exactOptional(),
        mime: z
          .enum(['image/png', 'image/jpeg', 'image/gif', 'application/pdf', 'audio/mpeg'])
          .meta({ description: 'The mime type.', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'Original File name.' }).exactOptional(),
        sha1: z
          .string()
          .meta({ description: 'Hash sum of the file.', readOnly: true })
          .exactOptional(),
        size: z
          .int()
          .meta({ description: 'The File size in bytes.', readOnly: true })
          .exactOptional(),
        tags: z.array(z.string()).meta({ description: 'The tags list.' }).exactOptional(),
        updatedTime: ServerTimestampSchema.meta({
          description: 'The latest update date/time.',
        }).exactOptional(),
        width: z
          .int()
          .meta({ description: 'Image width, applicable to images only.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesId: t.procedure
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
  getFilesIdDownload: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        imageSize: z
          .string()
          .regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)
          .meta({ examples: ['700x700'] })
          .exactOptional(),
      }),
    )
    .output(z.string().meta({ readOnly: true }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesIdDownloadExtension: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        extension: z.enum(['.png', '.jpg', '.gif']),
      }),
    )
    .output(z.string().meta({ readOnly: true }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
