import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTagsForResourceRouter = t.router({
  postListTagsForResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          ResourceARN: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1011, {
              expected: 'a string of at most 1011 characters',
            }),
          ).annotate({
            description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
