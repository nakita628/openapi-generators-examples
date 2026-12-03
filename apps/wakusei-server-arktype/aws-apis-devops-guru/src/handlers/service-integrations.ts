import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ServiceIntegration: type({
        'OpsCenter?': OpsCenterIntegrationConfigSchema,
        'LogsAnomalyDetection?': type(LogsAnomalyDetectionIntegrationConfigSchema).and(
          type('unknown').describe(
            ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
          ),
        ),
      }).describe(
        ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
      ),
    }),
  )
  .output(UpdateServiceIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
