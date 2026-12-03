import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OperationSchema,
  QueryjobProjectResultsSchema,
  QueryjobResultsOverviewSchema,
  QueryjobSchema,
} from '../components'

const t = initTRPC.create()

export const queryjobsRouter = t.router({
  postQueryjobs: t.procedure
    .input(
      v.object({
        language: v.string(),
        'project-id': v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.minLength(0),
            v.maxLength(200),
          ),
        ),
        'projects-list': v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobId: t.procedure
    .input(v.object({ 'queryjob-id': v.string() }))
    .output(QueryjobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobIdResults: t.procedure
    .input(
      v.object({
        'queryjob-id': v.string(),
        start: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(QueryjobResultsOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobIdResultsProjectId: t.procedure
    .input(
      v.object({
        'queryjob-id': v.string(),
        'project-id': v.string(),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        nofilter: v.optional(v.boolean(), false),
      }),
    )
    .output(QueryjobProjectResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
