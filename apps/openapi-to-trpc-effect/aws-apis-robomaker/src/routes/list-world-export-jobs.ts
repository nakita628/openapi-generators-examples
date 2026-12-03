import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListWorldExportJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldExportJobsRouter = t.router({
  postListWorldExportJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorldExportJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
