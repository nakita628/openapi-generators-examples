import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AthenaIntegrationsSetSchema } from '../components'

const t = initTRPC.create()

export const ActionGetFlowLogsIntegrationTemplateRouter = t.router({
  getActionGetFlowLogsIntegrationTemplate: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        FlowLogId: z.string(),
        ConfigDeliveryS3DestinationArn: z.string(),
        IntegrateService: z
          .object({
            AthenaIntegrations: z
              .intersection(
                AthenaIntegrationsSetSchema,
                z
                  .any()
                  .meta({ description: 'Information about the integration with Amazon Athena.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes service integrations with VPC Flow logs.' }),
        Action: z.literal('GetFlowLogsIntegrationTemplate'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetFlowLogsIntegrationTemplate: t.procedure
    .input(
      z.object({
        Action: z.literal('GetFlowLogsIntegrationTemplate'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
