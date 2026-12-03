import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEventTypesFilterSchema, ListEventTypesResultSchema } from '../components'

const t = initTRPC.create()

export const listEventTypesRouter = t.router({
  postListEventTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Filters: Schema.optionalKey(
            Schema.Array(ListEventTypesFilterSchema).annotate({
              description: 'The filters to use to return information by service or resource type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEventTypesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
