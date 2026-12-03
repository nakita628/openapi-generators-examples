import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetWorkUnitsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetWorkUnitsRouter = t.router({
  postGetWorkUnits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageSize: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          QueryId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ).annotate({ description: 'The ID of the plan query operation.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkUnitsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
