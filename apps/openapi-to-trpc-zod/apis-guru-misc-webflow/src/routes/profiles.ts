import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema, ProfileSchema } from '../components'

const t = initTRPC.create()

export const profilesRouter = t.router({
  getProfilesProfileId: t.procedure
    .input(z.object({ profileId: z.string() }))
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsProfilesProfileId: t.procedure
    .input(z.object({ profileId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfilesProfileId: t.procedure
    .input(z.object({ profileId: z.string() }))
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
