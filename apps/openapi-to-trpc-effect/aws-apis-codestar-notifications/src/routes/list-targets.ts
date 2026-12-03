import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTargetsFilterSchema, ListTargetsResultSchema } from '../components'

const t = initTRPC.create()

export const listTargetsRouter = t.router({
  postListTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Filters: Schema.optionalKey(
            Schema.Array(ListTargetsFilterSchema).annotate({
              description:
                '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTargetsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
