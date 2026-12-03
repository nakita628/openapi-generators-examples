import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AthenaIntegrationsSetSchema } from '../components'

const t = initTRPC.create()

export const ActionGetFlowLogsIntegrationTemplateRouter = t.router({
  getActionGetFlowLogsIntegrationTemplate: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        FlowLogId: v.string(),
        ConfigDeliveryS3DestinationArn: v.string(),
        IntegrateService: v.pipe(
          v.partial(
            v.object({
              AthenaIntegrations: v.intersect([
                AthenaIntegrationsSetSchema,
                v.pipe(
                  v.any(),
                  v.description('Information about the integration with Amazon Athena.'),
                ),
              ]),
            }),
          ),
          v.description('Describes service integrations with VPC Flow logs.'),
        ),
        Action: v.literal('GetFlowLogsIntegrationTemplate'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetFlowLogsIntegrationTemplate: t.procedure
    .input(
      v.object({
        Action: v.literal('GetFlowLogsIntegrationTemplate'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
