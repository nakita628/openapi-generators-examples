import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProfilesSchema } from '../components'

const t = initTRPC.create()

export const profilesRouter = t.router({
  getProfiles: t.procedure.output(Schema.toStandardSchemaV1(ProfilesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
