import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedFolderObjectSchema, FolderSchema, PagesLinkSchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [50] })
          .exactOptional(),
        parent_folder_id: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        type: z
          .literal('list')
          .meta({ examples: ['list'] })
          .exactOptional(),
        data: z
          .array(FolderSchema)
          .meta({
            description:
              'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
          })
          .exactOptional(),
        total_count: z
          .int()
          .meta({ description: 'Total number of folders', examples: [2] })
          .exactOptional(),
        pages: PagesLinkSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      z.object({
        folder: z.object({
          name: z
            .string()
            .meta({ description: 'The name of the folder', examples: ['Product Documentation'] }),
          description: z
            .string()
            .meta({
              description: 'The description of the folder',
              examples: ['Internal product documentation'],
            })
            .exactOptional(),
          emoji: z
            .string()
            .meta({ description: 'An emoji for the folder', examples: ['📚'] })
            .exactOptional(),
          parent_folder_id: z
            .int()
            .nullable()
            .meta({ description: 'The ID of the parent folder', examples: [null] })
            .exactOptional(),
        }),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        folder: z.object({
          name: z
            .string()
            .meta({
              description: 'The name of the folder',
              examples: ['Updated Product Documentation'],
            })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: 'The description of the folder',
              examples: ['Updated internal product documentation'],
            })
            .exactOptional(),
          emoji: z
            .string()
            .meta({ description: 'An emoji for the folder', examples: ['📖'] })
            .exactOptional(),
          parent_folder_id: z
            .int()
            .nullable()
            .meta({
              description:
                'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
              examples: [null],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeletedFolderObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
