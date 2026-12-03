import { os } from '@orpc/server'
import {
  DeleteRegistrationCodeResponseSchema,
  GetRegistrationCodeResponseSchema,
} from '../components'

export const getRegistrationcode = os
  .route({
    method: 'GET',
    path: '/registrationcode',
    description:
      '<p>Gets a registration code used to register a CA certificate with IoT.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetRegistrationCode</a> action.</p>',
    successDescription: 'Success',
  })
  .output(GetRegistrationCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRegistrationcode = os
  .route({
    method: 'DELETE',
    path: '/registrationcode',
    description:
      '<p>Deletes a CA certificate registration code.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteRegistrationCode</a> action.</p>',
    successDescription: 'Success',
  })
  .output(DeleteRegistrationCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
