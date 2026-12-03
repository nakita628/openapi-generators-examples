import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProfileSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(Schema.toStandardSchemaV1(ProfileSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
