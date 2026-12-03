import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeScalingProcessTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeScalingProcessTypes',
    description:
      'Describes the scaling process types for use with the <a>ResumeProcesses</a> and <a>SuspendProcesses</a> APIs.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeScalingProcessTypes'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeScalingProcessTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeScalingProcessTypes',
    description:
      'Describes the scaling process types for use with the <a>ResumeProcesses</a> and <a>SuspendProcesses</a> APIs.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeScalingProcessTypes'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
