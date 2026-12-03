import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAccountSettingsInputSchema, GetAccountSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetAccountSettingsRouter = t.router({
  postXAmzTargetAwsProton20200720GetAccountSettings: t.procedure
    .input(Schema.toStandardSchemaV1(GetAccountSettingsInputSchema))
    .output(Schema.toStandardSchemaV1(GetAccountSettingsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
