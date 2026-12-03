import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDistributionLinksSchema,
  DistributionsResponseSchema,
  RetrieveDistributionLinksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const distributionsRouter = t.router({
  getDistributions: t.procedure
    .input(z.object({ surveyId: z.string() }))
    .output(DistributionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDistributions: t.procedure.input(CreateDistributionLinksSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDistributionsDistributionIdLinks: t.procedure
    .input(z.object({ surveyId: z.string(), DistributionId: z.string() }))
    .output(RetrieveDistributionLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
