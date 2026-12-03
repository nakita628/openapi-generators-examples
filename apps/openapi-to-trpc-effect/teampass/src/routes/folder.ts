import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FolderNodeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFolderWritableFolders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WritableFolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolderCreate: t.procedure
    .input(Schema.toStandardSchemaV1(FolderCreateBodySchema))
    .output(Schema.toStandardSchemaV1(CreatedResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFolderUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(FolderUpdateBodySchema))
    .output(Schema.toStandardSchemaV1(FolderUpdateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFolderDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(FolderDeleteResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
