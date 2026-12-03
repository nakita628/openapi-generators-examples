import { os } from '@orpc/server'
import {
  DescribeAttackStatisticsRequestSchema,
  DescribeAttackStatisticsResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616DescribeAttackStatistics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics',
    description:
      "<p>Provides information about the number and type of attacks Shield has detected in the last year for all resources that belong to your account, regardless of whether you've defined Shield protections for them. This operation is available to Shield customers as well as to Shield Advanced customers.</p> <p>The operation returns data for the time range of midnight UTC, one year ago, to midnight UTC, today. For example, if the current time is <code>2020-10-26 15:39:32 PDT</code>, equal to <code>2020-10-26 22:39:32 UTC</code>, then the time range for the attack data returned is from <code>2019-10-26 00:00:00 UTC</code> to <code>2020-10-26 00:00:00 UTC</code>. </p> <p>The time range indicates the period covered by the attack statistics data items.</p>",
    successDescription: 'Success',
  })
  .input(DescribeAttackStatisticsRequestSchema)
  .output(DescribeAttackStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
