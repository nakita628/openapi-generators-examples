import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSamplingTargetsResultSchema, SamplingStatisticsDocumentSchema } from '../components'

const t = initTRPC.create()

export const SamplingTargetsRouter = t.router({
  postSamplingTargets: t.procedure
    .input(
      z.object({
        SamplingStatisticsDocuments: z
          .array(SamplingStatisticsDocumentSchema)
          .max(25)
          .meta({
            description: 'Information about rules that the service is using to sample requests.',
          }),
      }),
    )
    .output(GetSamplingTargetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
