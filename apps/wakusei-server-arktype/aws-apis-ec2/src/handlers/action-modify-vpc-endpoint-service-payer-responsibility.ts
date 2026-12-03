import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyVpcEndpointServicePayerResponsibility = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    description: 'Modifies the payer responsibility for your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ServiceId: type('string'),
      PayerResponsibility: type("'ServiceOwner'"),
      Action: type("'ModifyVpcEndpointServicePayerResponsibility'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpcEndpointServicePayerResponsibility = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    description: 'Modifies the payer responsibility for your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'ModifyVpcEndpointServicePayerResponsibility'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
