import { initTRPC, TRPCError } from '@trpc/server'
import { GetTechnicalIndicators200ResponseSchema } from '../components'

const t = initTRPC.create()

export const technicalIndicatorsRouter = t.router({
  getTechnicalIndicators: t.procedure.output(GetTechnicalIndicators200ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
