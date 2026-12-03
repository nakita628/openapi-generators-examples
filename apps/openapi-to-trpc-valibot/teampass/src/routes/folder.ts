import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
        }),
      ),
    )
    .output(v.array(FolderNodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFolderWritableFolders: t.procedure.output(v.array(WritableFolderSchema)).query(() => {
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(FolderDeleteResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
