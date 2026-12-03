import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateDistributionLinksSchema,
  DistributionsResponseSchema,
  RetrieveDistributionLinksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const distributionsRouter = t.router({
  getDistributions: t.procedure
    .input(v.object({ surveyId: v.string() }))
    .output(DistributionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDistributions: t.procedure.input(CreateDistributionLinksSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDistributionsDistributionIdLinks: t.procedure
    .input(v.object({ surveyId: v.string(), DistributionId: v.string() }))
    .output(RetrieveDistributionLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
