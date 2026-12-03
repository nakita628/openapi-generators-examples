import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListOrdersOutputSchema } from '../components'

const t = initTRPC.create()

export const listOrdersRouter = t.router({
  getListOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OutpostIdentifierFilter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/,
              ),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 180, {
                expected: 'a string of at most 180 characters',
              }),
            ),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(\d+)##(\S+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The pagination token.' }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'The maximum page size.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrdersOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
