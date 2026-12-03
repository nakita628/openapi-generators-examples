import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeServiceIntegrationResponseSchema,
  LogsAnomalyDetectionIntegrationConfigSchema,
  OpsCenterIntegrationConfigSchema,
  UpdateServiceIntegrationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const serviceIntegrationsRouter = t.router({
  getServiceIntegrations: t.procedure.output(DescribeServiceIntegrationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServiceIntegrations: t.procedure
    .input(
      z.object({
        ServiceIntegration: z
          .object({
            OpsCenter: OpsCenterIntegrationConfigSchema.exactOptional(),
            LogsAnomalyDetection: z
              .intersection(
                LogsAnomalyDetectionIntegrationConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
          }),
      }),
    )
    .output(UpdateServiceIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
