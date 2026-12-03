import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SsoConfigModelGetSchema, SsoConfigModelSchema, SsoModelSchema } from '../components'

const t = initTRPC.create()

export const ssoRouter = t.router({
  getSsoConfig: t.procedure.output(SsoConfigModelGetSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSsoConfig: t.procedure.input(SsoConfigModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSsoConfigSsoConfigId: t.procedure
    .input(z.object({ sso_config_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoLogin: t.procedure.input(SsoModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
