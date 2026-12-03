import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionStartVpcEndpointServicePrivateDnsVerification = os
  .route({
    method: 'GET',
    path: '/#Action=StartVpcEndpointServicePrivateDnsVerification',
    description:
      '<p>Initiates the verification process to prove that the service provider owns the private DNS name domain for the endpoint service.</p> <p>The service provider must successfully perform the verification before the consumer can use the name to access the service.</p> <p>Before the service provider runs this command, they must add a record to the DNS server.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ServiceId: v.string(),
      Action: v.literal('StartVpcEndpointServicePrivateDnsVerification'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartVpcEndpointServicePrivateDnsVerification = os
  .route({
    method: 'POST',
    path: '/#Action=StartVpcEndpointServicePrivateDnsVerification',
    description:
      '<p>Initiates the verification process to prove that the service provider owns the private DNS name domain for the endpoint service.</p> <p>The service provider must successfully perform the verification before the consumer can use the name to access the service.</p> <p>Before the service provider runs this command, they must add a record to the DNS server.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('StartVpcEndpointServicePrivateDnsVerification'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
