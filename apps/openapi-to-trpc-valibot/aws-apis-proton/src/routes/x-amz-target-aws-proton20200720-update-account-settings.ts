import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAccountSettingsInputSchema, UpdateAccountSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateAccountSettingsRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateAccountSettings: t.procedure
    .input(UpdateAccountSettingsInputSchema)
    .output(UpdateAccountSettingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
