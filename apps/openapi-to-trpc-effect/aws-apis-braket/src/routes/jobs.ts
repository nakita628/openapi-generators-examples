import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchJobsFilterSchema, SearchJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  postJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.Array(SearchJobsFilterSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(10))
            .annotate({ description: 'The filter values to use when searching for a job.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
