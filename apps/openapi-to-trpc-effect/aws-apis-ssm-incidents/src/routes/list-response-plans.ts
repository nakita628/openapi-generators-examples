import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListResponsePlansOutputSchema } from '../components'

const t = initTRPC.create()

export const listResponsePlansRouter = t.router({
  postListResponsePlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponsePlansOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
