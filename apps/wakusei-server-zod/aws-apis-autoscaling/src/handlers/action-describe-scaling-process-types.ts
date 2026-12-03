import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeScalingProcessTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeScalingProcessTypes',
    description:
      'Describes the scaling process types for use with the <a>ResumeProcesses</a> and <a>SuspendProcesses</a> APIs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeScalingProcessTypes'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeScalingProcessTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeScalingProcessTypes',
    description:
      'Describes the scaling process types for use with the <a>ResumeProcesses</a> and <a>SuspendProcesses</a> APIs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeScalingProcessTypes'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
