import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const filtersRouter = t.router({
  getFiltersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          unsafe: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiltersFilters: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filters: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
