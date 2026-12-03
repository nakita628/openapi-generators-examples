import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const multipleTypesMultipleExamplesRouter = t.router({
  postMultipleTypesMultipleExamples: t.procedure
    .input(
      z.object({
        'string (format: date)': z.iso.date().exactOptional(),
        'string (format: date-time)': z.iso.datetime({ offset: true }).exactOptional(),
        'string (format: string)': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
