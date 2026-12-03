import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeWorldResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldRouter = t.router({
  postDescribeWorld: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          world: Schema.String.check(
            Schema.isPattern(/arn:.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({
            description: 'The Amazon Resource Name (arn) of the world you want to describe.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeWorldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
