import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileFullSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsRouter = t.router({
  getSharedItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
