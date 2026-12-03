import { os } from '@orpc/server'
import * as z from 'zod'
import { InstanceEventWindowTimeRangeRequestSchema } from '../components'

export const getActionModifyInstanceEventWindow = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceEventWindow',
    description:
      '<p>Modifies the specified event window.</p> <p>You can define either a set of time ranges or a cron expression when modifying the event window, but not both.</p> <p>To modify the targets associated with the event window, use the <a>AssociateInstanceEventWindow</a> and <a>DisassociateInstanceEventWindow</a> API.</p> <p>If Amazon Web Services has already scheduled an event, modifying an event window won\'t change the time of the scheduled event.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Name: z.string().exactOptional(),
      InstanceEventWindowId: z.string(),
      TimeRange: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InstanceEventWindowTimeRangeRequestSchema),
        )
        .exactOptional(),
      CronExpression: z.string().exactOptional(),
      Action: z.literal('ModifyInstanceEventWindow'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyInstanceEventWindow = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyInstanceEventWindow',
    description:
      '<p>Modifies the specified event window.</p> <p>You can define either a set of time ranges or a cron expression when modifying the event window, but not both.</p> <p>To modify the targets associated with the event window, use the <a>AssociateInstanceEventWindow</a> and <a>DisassociateInstanceEventWindow</a> API.</p> <p>If Amazon Web Services has already scheduled an event, modifying an event window won\'t change the time of the scheduled event.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyInstanceEventWindow'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
