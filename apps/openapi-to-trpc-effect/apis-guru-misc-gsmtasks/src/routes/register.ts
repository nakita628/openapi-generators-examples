import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegistrationAccountSchema,
  RegistrationSchema,
  RegistrationUserSchema,
} from '../components'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          account: RegistrationAccountSchema,
          token: Schema.String.annotate({ readOnly: true }),
          user: RegistrationUserSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
