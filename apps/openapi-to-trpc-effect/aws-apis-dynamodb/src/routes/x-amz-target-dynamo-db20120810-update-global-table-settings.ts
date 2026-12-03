import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateGlobalTableSettingsInputSchema,
  UpdateGlobalTableSettingsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateGlobalTableSettingsRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateGlobalTableSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGlobalTableSettingsInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateGlobalTableSettingsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
