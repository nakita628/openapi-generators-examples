import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RegistrationAccountSchema,
  RegistrationSchema,
  RegistrationUserSchema,
} from '../components'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: RegistrationAccountSchema,
        token: v.pipe(v.string(), v.metadata({ readOnly: true })),
        user: RegistrationUserSchema,
      }),
    )
    .output(RegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
