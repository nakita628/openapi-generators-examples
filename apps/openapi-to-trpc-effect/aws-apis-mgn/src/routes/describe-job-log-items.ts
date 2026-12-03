import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeJobLogItemsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeJobLogItemsRouter = t.router({
  postDescribeJobLogItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          jobID: Schema.String.check(
            Schema.isPattern(/^mgnjob-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 24, {
              expected: 'a string of 24 characters',
            }),
          ).annotate({ description: 'Request to describe Job log job ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeJobLogItemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
