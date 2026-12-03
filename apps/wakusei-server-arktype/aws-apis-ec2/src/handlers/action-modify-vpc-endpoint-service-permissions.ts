import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifyVpcEndpointServicePermissions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcEndpointServicePermissions',
    description:
      '<p>Modifies the permissions for your VPC endpoint service. You can add or remove permissions for service consumers (Amazon Web Services accounts, users, and IAM roles) to connect to your endpoint service.</p> <p>If you grant permissions to all principals, the service is public. Any users who know the name of a public service can send a request to attach an endpoint. If the service does not require manual approval, attachments are automatically approved.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ServiceId: type('string'),
      'AddAllowedPrincipals?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'RemoveAllowedPrincipals?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: type("'ModifyVpcEndpointServicePermissions'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpcEndpointServicePermissions = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpcEndpointServicePermissions',
    description:
      '<p>Modifies the permissions for your VPC endpoint service. You can add or remove permissions for service consumers (Amazon Web Services accounts, users, and IAM roles) to connect to your endpoint service.</p> <p>If you grant permissions to all principals, the service is public. Any users who know the name of a public service can send a request to attach an endpoint. If the service does not require manual approval, attachments are automatically approved.</p>',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'ModifyVpcEndpointServicePermissions'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
