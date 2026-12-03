import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

const t = initTRPC.create()

export const oralquestionsRouter = t.router({
  getOralquestionsList: t.procedure
    .input(
      z.object({
        'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.questionType': z.enum(['Substantive', 'Topical']).exactOptional(),
        'parameters.oralQuestionTimeId': z.int32().exactOptional(),
        'parameters.askingMemberIds': z.array(z.int32()).exactOptional(),
        'parameters.uINs': z.array(z.int32()).exactOptional(),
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
