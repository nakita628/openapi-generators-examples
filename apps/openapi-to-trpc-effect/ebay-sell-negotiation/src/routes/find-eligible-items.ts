import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PagedEligibleItemCollectionSchema } from '../components'

const t = initTRPC.create()

export const findEligibleItemsRouter = t.router({
  getFindEligibleItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedEligibleItemCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
