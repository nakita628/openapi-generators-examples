import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAccountSettingsInputSchema, UpdateAccountSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateAccountSettingsRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateAccountSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAccountSettingsInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateAccountSettingsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
