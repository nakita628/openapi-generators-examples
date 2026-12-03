import { initTRPC, TRPCError } from '@trpc/server'
import { ProfilesSchema } from '../components'

const t = initTRPC.create()

export const profilesRouter = t.router({
  getProfiles: t.procedure.output(ProfilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
