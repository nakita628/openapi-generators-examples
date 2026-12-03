import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteV2LoggingLevelTargetTypeTargetName = os
  .route({
    method: 'DELETE',
    path: '/v2LoggingLevel#targetType&targetName',
    description:
      '<p>Deletes a logging level.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteV2LoggingLevel</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      targetType: type("'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'"),
      targetName: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
