import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  postReports: t.procedure
    .input(
      z.object({
        client: z.string(),
        option: z
          .enum([
            'ValidatePayload',
            'CheckConnections',
            'SendImmediately',
            'SkipSend',
            'SkipInvalidItems',
          ])
          .exactOptional(),
        default: z.array(z.string()).exactOptional(),
        routeTo: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
