import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { JobFeedResponseSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  postJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          city: Schema.Literals(['Victoria', 'Vancouver'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Victoria')))
            .annotate({
              description:
                'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
            }),
          jobTypes: Schema.optionalKey(
            Schema.Literals([[1], [2]]).annotate({
              description:
                'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
            }),
          ),
          lastRequestDate: Schema.optionalKey(
            Schema.Literal('2018-08-29T00:00:00.000Z').annotate({
              description:
                'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
            }),
          ),
          majorProjects: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
          }),
          region: Schema.Literals([1, 2])
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobFeedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
