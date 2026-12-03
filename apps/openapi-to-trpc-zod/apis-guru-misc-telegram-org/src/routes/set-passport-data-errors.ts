import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PassportElementErrorSchema } from '../components'

const t = initTRPC.create()

export const setPassportDataErrorsRouter = t.router({
  postSetPassportDataErrors: t.procedure
    .input(
      z.object({
        errors: z
          .array(PassportElementErrorSchema)
          .meta({ description: 'A JSON-serialized array describing the errors' }),
        user_id: z.int().meta({ description: 'User identifier' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
