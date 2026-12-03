import { os } from '@orpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionDescribeLaunchConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLaunchConfigurations',
    description: 'Gets information about the launch configurations in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LaunchConfigurationNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen255Schema),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('DescribeLaunchConfigurations'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLaunchConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLaunchConfigurations',
    description: 'Gets information about the launch configurations in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeLaunchConfigurations'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
