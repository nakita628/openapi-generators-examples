import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListIncidentRecordsOutputSchema } from '../components'

const t = initTRPC.create()

export const listIncidentRecordsRouter = t.router({
  postListIncidentRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(5))
              .annotate({
                description:
                  "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListIncidentRecordsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
