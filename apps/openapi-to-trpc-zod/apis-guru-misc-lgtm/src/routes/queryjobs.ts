import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        language: z.string(),
        'project-id': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .min(0)
          .max(200)
          .exactOptional(),
        'projects-list': z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobId: t.procedure
    .input(z.object({ 'queryjob-id': z.string() }))
    .output(QueryjobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobIdResults: t.procedure
    .input(
      z.object({
        'queryjob-id': z.string(),
        start: z.string().exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(QueryjobResultsOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobIdResultsProjectId: t.procedure
    .input(
      z.object({
        'queryjob-id': z.string(),
        'project-id': z.string(),
        start: z.int32().exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        nofilter: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(QueryjobProjectResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
