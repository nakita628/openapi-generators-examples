import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ServiceIntegration: v.pipe(
          v.partial(
            v.object({
              OpsCenter: OpsCenterIntegrationConfigSchema,
              LogsAnomalyDetection: v.intersect([
                LogsAnomalyDetectionIntegrationConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
          ),
        ),
      }),
    )
    .output(UpdateServiceIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
