import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListLoggingConfigurationsRequestSchema,
  ListLoggingConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListLoggingConfigurationsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListLoggingConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(ListLoggingConfigurationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListLoggingConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
