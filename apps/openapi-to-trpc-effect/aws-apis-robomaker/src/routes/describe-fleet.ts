import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeFleetResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFleetRouter = t.router({
  postDescribeFleet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fleet: Schema.String.check(
            Schema.isPattern(/arn:.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeFleetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
