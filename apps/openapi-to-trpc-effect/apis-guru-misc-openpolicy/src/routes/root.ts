import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryInputSchemaSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pretty: Schema.optionalKey(Schema.Boolean), body: QueryInputSchemaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
