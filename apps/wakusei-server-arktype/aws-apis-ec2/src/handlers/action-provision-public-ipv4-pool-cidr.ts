import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionProvisionPublicIpv4PoolCidr = os
  .route({
    method: 'GET',
    path: '/#Action=ProvisionPublicIpv4PoolCidr',
    description:
      '<p>Provision a CIDR to a public IPv4 pool.</p> <p>For more information about IPAM, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      IpamPoolId: type('string'),
      PoolId: type('string'),
      NetmaskLength: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'ProvisionPublicIpv4PoolCidr'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionProvisionPublicIpv4PoolCidr = os
  .route({
    method: 'POST',
    path: '/#Action=ProvisionPublicIpv4PoolCidr',
    description:
      '<p>Provision a CIDR to a public IPv4 pool.</p> <p>For more information about IPAM, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ProvisionPublicIpv4PoolCidr'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
