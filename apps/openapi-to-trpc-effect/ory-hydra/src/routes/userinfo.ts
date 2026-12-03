import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OidcUserInfoSchema } from '../components'

const t = initTRPC.create()

export const userinfoRouter = t.router({
  getUserinfo: t.procedure.output(Schema.toStandardSchemaV1(OidcUserInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
