import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
