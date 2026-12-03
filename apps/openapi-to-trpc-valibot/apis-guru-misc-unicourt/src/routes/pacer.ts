import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PACERImportCaseSchema } from '../components'

const t = initTRPC.create()

export const pacerRouter = t.router({
  getPacerImportCaseByCourtUsingCaseNumber: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
          v.metadata({ examples: ['2:15-mc-12345'] }),
        ),
        courtId: v.pipe(v.string(), v.codePoints(18)),
      }),
    )
    .output(PACERImportCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
