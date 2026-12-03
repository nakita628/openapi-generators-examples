import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptySchema, ProfileSchema } from '../components'

const t = initTRPC.create()

export const profilesRouter = t.router({
  getProfilesProfileId: t.procedure
    .input(v.object({ profileId: v.string() }))
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsProfilesProfileId: t.procedure
    .input(v.object({ profileId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfilesProfileId: t.procedure
    .input(v.object({ profileId: v.string() }))
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
