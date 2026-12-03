import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListWorldGenerationJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldGenerationJobsRouter = t.router({
  postListWorldGenerationJobs: t.procedure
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
                  'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorldGenerationJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
