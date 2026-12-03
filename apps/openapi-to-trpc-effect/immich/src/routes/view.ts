import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssetResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const viewRouter = t.router({
  getViewFolder: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getViewFolderUniquePaths: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
