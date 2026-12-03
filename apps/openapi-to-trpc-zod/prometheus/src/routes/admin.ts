import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CleanTombstonesOutputBodySchema,
  DeleteSeriesOutputBodySchema,
  SnapshotOutputBodySchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminTsdbDeleteSeries: t.procedure
    .input(
      z.object({
        'match[]': z.array(z.string()),
        start: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
      }),
    )
    .output(DeleteSeriesOutputBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTsdbDeleteSeries: t.procedure
    .input(
      z.object({
        'match[]': z.array(z.string()),
        start: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
      }),
    )
    .output(DeleteSeriesOutputBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminTsdbCleanTombstones: t.procedure.output(CleanTombstonesOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminTsdbCleanTombstones: t.procedure.output(CleanTombstonesOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminTsdbSnapshot: t.procedure
    .input(z.object({ skip_head: z.string().exactOptional() }))
    .output(SnapshotOutputBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTsdbSnapshot: t.procedure
    .input(z.object({ skip_head: z.string().exactOptional() }))
    .output(SnapshotOutputBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
