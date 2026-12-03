import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

const t = initTRPC.create()

export const oralquestiontimesRouter = t.router({
  getOralquestiontimesList: t.procedure
    .input(
      z.object({
        'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.deadlineDateStart': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.deadlineDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.oralQuestionTimeId': z.int32().exactOptional(),
        'parameters.answeringBodyIds': z.array(z.int32()).exactOptional(),
        'parameters.skip': z.int32().exactOptional(),
        'parameters.take': z.int32().exactOptional(),
      }),
    )
    .output(ApiResponseListPublishedWrittenQuestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
