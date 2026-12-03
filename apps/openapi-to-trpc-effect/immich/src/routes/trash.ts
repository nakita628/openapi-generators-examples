import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BulkIdsDtoSchema, TrashResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const trashRouter = t.router({
  postTrashEmpty: t.procedure
    .output(Schema.toStandardSchemaV1(TrashResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrashRestore: t.procedure
    .output(Schema.toStandardSchemaV1(TrashResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrashRestoreAssets: t.procedure
    .input(Schema.toStandardSchemaV1(BulkIdsDtoSchema))
    .output(Schema.toStandardSchemaV1(TrashResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
