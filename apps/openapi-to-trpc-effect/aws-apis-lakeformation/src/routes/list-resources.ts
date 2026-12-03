import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterConditionSchema, ListResourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListResourcesRouter = t.router({
  postListResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          FilterConditionList: Schema.optionalKey(
            Schema.Array(FilterConditionSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(20))
              .annotate({
                description:
                  'Any applicable row-level and/or column-level filtering conditions for the resources.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
