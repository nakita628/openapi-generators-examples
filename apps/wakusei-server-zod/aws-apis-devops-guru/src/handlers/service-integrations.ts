import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeServiceIntegrationResponseSchema,
  LogsAnomalyDetectionIntegrationConfigSchema,
  OpsCenterIntegrationConfigSchema,
  UpdateServiceIntegrationResponseSchema,
} from '../components'

export const getServiceIntegrations = os
  .route({
    method: 'GET',
    path: '/service-integrations',
    description:
      ' Returns the integration status of services that are integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. ',
    successDescription: 'Success',
  })
  .output(DescribeServiceIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServiceIntegrations = os
  .route({
    method: 'PUT',
    path: '/service-integrations',
    description:
      ' Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
