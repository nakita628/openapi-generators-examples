import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListUserProfilesRequestSchema, ListUserProfilesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListUserProfilesRouter = t.router({
  postXAmzTargetCodeStar20170419ListUserProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(ListUserProfilesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListUserProfilesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
