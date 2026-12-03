import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ForecastPerformanceRequestSchema,
  PortfolioAbcModelSchema,
  PortfolioModelSchema,
  PortfolioRequestSchema,
  PortfolioXyzModelSchema,
  RewindResponseSchema,
} from '../components'

const t = initTRPC.create()

export const portfolioRouter = t.router({
  postPortfolio: t.procedure
    .input(Schema.toStandardSchemaV1(PortfolioRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(PortfolioModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAbc: t.procedure
    .input(Schema.toStandardSchemaV1(PortfolioRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(PortfolioAbcModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioFileToPortfolio: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPortfolioForecastPerformanceRewind: t.procedure
    .input(Schema.toStandardSchemaV1(ForecastPerformanceRequestSchema))
    .output(Schema.toStandardSchemaV1(RewindResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioXyz: t.procedure
    .input(Schema.toStandardSchemaV1(PortfolioRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(PortfolioXyzModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
