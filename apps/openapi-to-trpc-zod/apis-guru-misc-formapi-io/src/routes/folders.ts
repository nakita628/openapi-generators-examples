import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(z.object({ parent_folder_id: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          parent_folder_id: z.string().nullable().exactOptional(),
          path: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      z
        .object({
          folder: z.object({ name: z.string(), parent_folder_id: z.string().exactOptional() }),
        })
        .meta({ examples: [{ folder: { name: 'Folder 3' } }] }),
    )
    .output(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        parent_folder_id: z.string().nullable().exactOptional(),
        path: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderId: t.procedure
    .input(z.object({ folder_id: z.string() }))
    .output(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        parent_folder_id: z.string().nullable().exactOptional(),
        path: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdMove: t.procedure
    .input(z.object({ folder_id: z.string(), parent_folder_id: z.string().exactOptional() }))
    .output(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        parent_folder_id: z.string().nullable().exactOptional(),
        path: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdRename: t.procedure
    .input(z.object({ folder_id: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
