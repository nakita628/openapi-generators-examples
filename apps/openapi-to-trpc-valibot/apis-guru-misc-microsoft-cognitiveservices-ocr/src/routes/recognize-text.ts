import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const recognizeTextRouter = t.router({
  postRecognizeText: t.procedure
    .input(
      v.object({
        mode: v.picklist(['Handwritten', 'Printed']),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
