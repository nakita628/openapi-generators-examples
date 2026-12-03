import { os } from '@orpc/server'
import * as z from 'zod'
import { RequestIpamResourceTagSchema } from '../components'

export const getActionModifyIpamPool = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyIpamPool',
    description:
      '<p>Modify the configurations of an IPAM pool.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/mod-pool-ipam.html">Modify a pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamPoolId: z.string(),
      Description: z.string().exactOptional(),
      AutoImport: z.stringbool().exactOptional(),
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
      ClearAllocationDefaultNetmaskLength: z.stringbool().exactOptional(),
      AddAllocationResourceTag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(RequestIpamResourceTagSchema, z.any())),
        )
        .exactOptional(),
      RemoveAllocationResourceTag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(RequestIpamResourceTagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ModifyIpamPool'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyIpamPool = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyIpamPool',
    description:
      '<p>Modify the configurations of an IPAM pool.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/mod-pool-ipam.html">Modify a pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyIpamPool'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
