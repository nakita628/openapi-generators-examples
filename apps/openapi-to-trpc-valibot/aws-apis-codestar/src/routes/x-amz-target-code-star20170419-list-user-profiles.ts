import { initTRPC, TRPCError } from '@trpc/server'
import { ListUserProfilesRequestSchema, ListUserProfilesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListUserProfilesRouter = t.router({
  postXAmzTargetCodeStar20170419ListUserProfiles: t.procedure
    .input(ListUserProfilesRequestSchema)
    .output(ListUserProfilesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
