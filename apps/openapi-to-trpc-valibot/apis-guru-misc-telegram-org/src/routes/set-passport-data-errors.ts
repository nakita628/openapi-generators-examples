import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PassportElementErrorSchema } from '../components'

const t = initTRPC.create()

export const setPassportDataErrorsRouter = t.router({
  postSetPassportDataErrors: t.procedure
    .input(
      v.object({
        errors: v.pipe(
          v.array(PassportElementErrorSchema),
          v.description('A JSON-serialized array describing the errors'),
        ),
        user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
