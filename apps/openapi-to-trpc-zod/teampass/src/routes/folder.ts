import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreatedResultSchema,
  FolderCreateBodySchema,
  FolderDeleteResultSchema,
  FolderNodeSchema,
  FolderUpdateBodySchema,
  FolderUpdateResultSchema,
  WritableFolderSchema,
} from '../components'

const t = initTRPC.create()

export const folderRouter = t.router({
  getFolderListFolders: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(500).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(FolderNodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFolderWritableFolders: t.procedure.output(z.array(WritableFolderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFolderCreate: t.procedure
    .input(FolderCreateBodySchema)
    .output(CreatedResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFolderUpdate: t.procedure
    .input(FolderUpdateBodySchema)
    .output(FolderUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFolderDelete: t.procedure
    .input(z.object({ id: z.int() }))
    .output(FolderDeleteResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
