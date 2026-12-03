import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTechnicalIndicators200ResponseSchema } from '../components'

const t = initTRPC.create()

export const technicalIndicatorsRouter = t.router({
  getTechnicalIndicators: t.procedure
    .output(Schema.toStandardSchemaV1(GetTechnicalIndicators200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
