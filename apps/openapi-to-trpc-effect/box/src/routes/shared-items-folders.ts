import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FolderFullSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsFoldersRouter = t.router({
  getSharedItemsFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
