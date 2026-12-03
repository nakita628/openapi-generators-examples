import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(PortfolioRequestSchema)
    .output(z.array(PortfolioModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAbc: t.procedure
    .input(PortfolioRequestSchema)
    .output(z.array(PortfolioAbcModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioFileToPortfolio: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPortfolioForecastPerformanceRewind: t.procedure
    .input(ForecastPerformanceRequestSchema)
    .output(RewindResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioXyz: t.procedure
    .input(PortfolioRequestSchema)
    .output(z.array(PortfolioXyzModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
