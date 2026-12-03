import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(v.partial(v.object({ parent_folder_id: v.string() })))
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.string(),
            name: v.string(),
            parent_folder_id: v.nullable(v.string()),
            path: v.string(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      v.pipe(
        v.object({
          folder: v.object({ name: v.string(), parent_folder_id: v.optional(v.string()) }),
        }),
        v.metadata({ examples: [{ folder: { name: 'Folder 3' } }] }),
      ),
    )
    .output(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          parent_folder_id: v.nullable(v.string()),
          path: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderId: t.procedure
    .input(v.object({ folder_id: v.string() }))
    .output(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          parent_folder_id: v.nullable(v.string()),
          path: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdMove: t.procedure
    .input(v.object({ folder_id: v.string(), parent_folder_id: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          parent_folder_id: v.nullable(v.string()),
          path: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdRename: t.procedure
    .input(v.object({ folder_id: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
