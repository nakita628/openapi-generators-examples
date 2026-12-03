import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  RegistrationAccountSchema,
  RegistrationSchema,
  RegistrationUserSchema,
} from '../components'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: RegistrationAccountSchema,
        token: z.string().meta({ readOnly: true }),
        user: RegistrationUserSchema,
      }),
    )
    .output(RegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
