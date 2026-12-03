import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateApplicationMaintenanceConfigurationRequestSchema,
  UpdateApplicationMaintenanceConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateApplicationMaintenanceConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(UpdateApplicationMaintenanceConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
