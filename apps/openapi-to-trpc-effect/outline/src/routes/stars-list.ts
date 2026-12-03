import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentSchema, PaginationSchema, PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsListRouter = t.router({
  postStarsList: t.procedure
    .input(Schema.toStandardSchemaV1(PaginationSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              stars: Schema.optionalKey(Schema.Array(StarSchema)),
              documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
            }),
          ),
          pagination: Schema.optionalKey(PaginationSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
