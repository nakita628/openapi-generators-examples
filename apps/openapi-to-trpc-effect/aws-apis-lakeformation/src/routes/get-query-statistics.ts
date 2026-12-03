import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetQueryStatisticsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetQueryStatisticsRouter = t.router({
  postGetQueryStatistics: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetQueryStatisticsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
