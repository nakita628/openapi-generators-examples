import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeAccountHealthResponseSchema,
  DescribeAccountOverviewResponseSchema,
  DescribeResourceCollectionHealthResponseSchema,
} from '../components'

export const getAccountsHealth = os
  .route({
    method: 'GET',
    path: '/accounts/health',
    description:
      ' Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. ',
    successDescription: 'Success',
  })
  .output(DescribeAccountHealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsOverview = os
  .route({
    method: 'POST',
    path: '/accounts/overview',
    description:
      ' For the time range passed in, returns the number of open reactive insight that were created, the number of open proactive insights that were created, and the Mean Time to Recover (MTTR) for all closed reactive insights. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      FromTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
        }),
      ToTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
        })
        .exactOptional(),
    }),
  )
  .output(DescribeAccountOverviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsHealthResourceCollectionResourceCollectionType = os
  .route({
    method: 'GET',
    path: '/accounts/health/resource-collection/{ResourceCollectionType}',
    description:
      ' Returns the number of open proactive insights, open reactive insights, and the Mean Time to Recover (MTTR) for all closed insights in resource collections in your account. You specify the type of Amazon Web Services resources collection. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceCollectionType: z.enum(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_TAGS']),
      NextToken: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36)
        .exactOptional(),
    }),
  )
  .output(DescribeResourceCollectionHealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
