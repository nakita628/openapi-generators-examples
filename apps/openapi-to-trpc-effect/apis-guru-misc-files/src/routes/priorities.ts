import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PriorityEntitySchema } from '../components'

const t = initTRPC.create()

export const prioritiesRouter = t.router({
  getPriorities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PriorityEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
