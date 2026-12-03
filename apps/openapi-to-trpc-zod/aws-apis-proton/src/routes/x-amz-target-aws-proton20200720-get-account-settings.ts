import { initTRPC, TRPCError } from '@trpc/server'
import { GetAccountSettingsInputSchema, GetAccountSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetAccountSettingsRouter = t.router({
  postXAmzTargetAwsProton20200720GetAccountSettings: t.procedure
    .input(GetAccountSettingsInputSchema)
    .output(GetAccountSettingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
