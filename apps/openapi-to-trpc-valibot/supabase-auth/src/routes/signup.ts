import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccessTokenResponseSchemaSchema,
  GoTrueSecuritySchema,
  UserSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const signupRouter = t.router({
  postSignup: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.email()),
          phone: v.string(),
          channel: v.picklist(['sms', 'whatsapp']),
          password: v.string(),
          data: v.object({}),
          code_challenge: v.string(),
          code_challenge_method: v.picklist(['plain', 's256']),
          gotrue_meta_security: GoTrueSecuritySchema,
        }),
      ),
    )
    .output(v.union([AccessTokenResponseSchemaSchema, UserSchemaSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
