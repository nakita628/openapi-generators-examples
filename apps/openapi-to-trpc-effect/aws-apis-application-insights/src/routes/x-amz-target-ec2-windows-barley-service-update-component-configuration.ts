import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateComponentConfigurationRequestSchema,
  UpdateComponentConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateComponentConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateComponentConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
