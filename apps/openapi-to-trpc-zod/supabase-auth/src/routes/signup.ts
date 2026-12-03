import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessTokenResponseSchemaSchema,
  GoTrueSecuritySchema,
  UserSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const signupRouter = t.router({
  postSignup: t.procedure
    .input(
      z.object({
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        channel: z.enum(['sms', 'whatsapp']).exactOptional(),
        password: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        code_challenge: z.string().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(z.xor([AccessTokenResponseSchemaSchema, UserSchemaSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
