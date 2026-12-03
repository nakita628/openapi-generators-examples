import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ClientProjectStatsSchema,
  ClientStringStatsSchema,
  CommissionStatsSchema,
  PopularLanguagePairsSchema,
  ReportFilterSchema,
  StatsSchema,
} from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure.output(Schema.toStandardSchemaV1(StatsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatsCommissions: t.procedure
    .output(Schema.toStandardSchemaV1(CommissionStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatsCommissions: t.procedure
    .input(Schema.toStandardSchemaV1(ReportFilterSchema))
    .output(Schema.toStandardSchemaV1(CommissionStatsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsPopularPairs: t.procedure
    .output(Schema.toStandardSchemaV1(PopularLanguagePairsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsProjects: t.procedure
    .output(Schema.toStandardSchemaV1(ClientProjectStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsStrings: t.procedure
    .output(Schema.toStandardSchemaV1(ClientStringStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
