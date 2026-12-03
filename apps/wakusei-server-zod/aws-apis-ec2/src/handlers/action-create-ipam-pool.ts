import { os } from '@orpc/server'
import * as z from 'zod'
import { RequestIpamResourceTagSchema, TagSpecificationSchema } from '../components'

export const getActionCreateIpamPool = os
  .route({
    method: 'GET',
    path: '/#Action=CreateIpamPool',
    description:
      '<p>Create an IP address pool for Amazon VPC IP Address Manager (IPAM). In IPAM, a pool is a collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses according to your routing and security needs. For example, if you have separate routing and security needs for development and production applications, you can create a pool for each.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-top-ipam.html">Create a top-level pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamScopeId: z.string(),
      Locale: z.string().exactOptional(),
      SourceIpamPoolId: z.string().exactOptional(),
      Description: z.string().exactOptional(),
      AddressFamily: z.enum(['ipv4', 'ipv6']),
      AutoImport: z.stringbool().exactOptional(),
      PubliclyAdvertisable: z.stringbool().exactOptional(),
      AllocationMinNetmaskLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(128),
        )
        .exactOptional(),
      AllocationMaxNetmaskLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(128),
        )
        .exactOptional(),
      AllocationDefaultNetmaskLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(128),
        )
        .exactOptional(),
      AllocationResourceTag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(RequestIpamResourceTagSchema, z.any())),
        )
        .exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      ClientToken: z.string().exactOptional(),
      AwsService: z.literal('ec2').exactOptional(),
      PublicIpSource: z.enum(['amazon', 'byoip']).exactOptional(),
      Action: z.literal('CreateIpamPool'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateIpamPool = os
  .route({
    method: 'POST',
    path: '/#Action=CreateIpamPool',
    description:
      '<p>Create an IP address pool for Amazon VPC IP Address Manager (IPAM). In IPAM, a pool is a collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses according to your routing and security needs. For example, if you have separate routing and security needs for development and production applications, you can create a pool for each.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-top-ipam.html">Create a top-level pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateIpamPool'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
