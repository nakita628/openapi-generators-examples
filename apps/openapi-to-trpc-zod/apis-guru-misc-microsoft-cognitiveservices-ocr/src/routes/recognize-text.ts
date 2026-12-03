import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const recognizeTextRouter = t.router({
  postRecognizeText: t.procedure
    .input(
      z.object({
        mode: z.enum(['Handwritten', 'Printed']),
        url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
