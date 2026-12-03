import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSimulationApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationApplicationRouter = t.router({
  postDescribeSimulationApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.String.check(
            Schema.isPattern(/arn:.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({
            description: 'The application information for the simulation application.',
          }),
          applicationVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(\$LATEST)|[0-9]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The version of the simulation application to describe.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSimulationApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
