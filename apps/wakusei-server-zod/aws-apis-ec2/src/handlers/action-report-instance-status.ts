import { os } from '@orpc/server'
import * as z from 'zod'
import { InstanceIdSchema, ReportInstanceReasonCodesSchema } from '../components'

export const getActionReportInstanceStatus = os
  .route({
    method: 'GET',
    path: '/#Action=ReportInstanceStatus',
    description:
      '<p>Submits feedback about the status of an instance. The instance must be in the <code>running</code> state. If your experience with the instance differs from the instance status returned by <a>DescribeInstanceStatus</a>, use <a>ReportInstanceStatus</a> to report your experience with the instance. Amazon EC2 collects this information to improve the accuracy of status checks.</p> <p>Use of this action does not change the value returned by <a>DescribeInstanceStatus</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Description: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      EndTime: z.iso.datetime({ offset: true }).exactOptional(),
      InstanceId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(InstanceIdSchema, z.any())),
      ),
      ReasonCode: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(ReportInstanceReasonCodesSchema, z.any())),
      ),
      StartTime: z.iso.datetime({ offset: true }).exactOptional(),
      Status: z.enum(['ok', 'impaired']),
      Action: z.literal('ReportInstanceStatus'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReportInstanceStatus = os
  .route({
    method: 'POST',
    path: '/#Action=ReportInstanceStatus',
    description:
      '<p>Submits feedback about the status of an instance. The instance must be in the <code>running</code> state. If your experience with the instance differs from the instance status returned by <a>DescribeInstanceStatus</a>, use <a>ReportInstanceStatus</a> to report your experience with the instance. Amazon EC2 collects this information to improve the accuracy of status checks.</p> <p>Use of this action does not change the value returned by <a>DescribeInstanceStatus</a>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ReportInstanceStatus'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
