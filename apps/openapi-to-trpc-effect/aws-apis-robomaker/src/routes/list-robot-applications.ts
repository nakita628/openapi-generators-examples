import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListRobotApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const listRobotApplicationsRouter = t.router({
  postListRobotApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          versionQualifier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/ALL/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The version qualifier of the robot application.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRobotApplicationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
