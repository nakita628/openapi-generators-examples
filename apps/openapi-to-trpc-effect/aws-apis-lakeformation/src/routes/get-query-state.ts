import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetQueryStateResponseSchema } from '../components'

const t = initTRPC.create()

export const GetQueryStateRouter = t.router({
  postGetQueryState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          QueryId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ).annotate({ description: 'The ID of the plan query operation.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetQueryStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
