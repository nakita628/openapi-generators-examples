import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSamplingTargetsResultSchema, SamplingStatisticsDocumentSchema } from '../components'

const t = initTRPC.create()

export const SamplingTargetsRouter = t.router({
  postSamplingTargets: t.procedure
    .input(
      v.object({
        SamplingStatisticsDocuments: v.pipe(
          v.pipe(v.array(SamplingStatisticsDocumentSchema), v.maxLength(25)),
          v.description('Information about rules that the service is using to sample requests.'),
        ),
      }),
    )
    .output(GetSamplingTargetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
