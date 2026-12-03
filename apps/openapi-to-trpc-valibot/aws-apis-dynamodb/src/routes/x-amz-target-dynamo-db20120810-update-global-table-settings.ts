import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateGlobalTableSettingsInputSchema,
  UpdateGlobalTableSettingsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateGlobalTableSettingsRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateGlobalTableSettings: t.procedure
    .input(UpdateGlobalTableSettingsInputSchema)
    .output(UpdateGlobalTableSettingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
