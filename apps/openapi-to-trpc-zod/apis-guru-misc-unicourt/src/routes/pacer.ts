import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PACERImportCaseSchema } from '../components'

const t = initTRPC.create()

export const pacerRouter = t.router({
  getPacerImportCaseByCourtUsingCaseNumber: t.procedure
    .input(
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .meta({ examples: ['2:15-mc-12345'] }),
        courtId: z.string().length(18),
      }),
    )
    .output(PACERImportCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
