import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteInstanceEventWindow = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteInstanceEventWindow',
    description:
      '<p>Deletes the specified event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ForceDelete: z.stringbool().exactOptional(),
      InstanceEventWindowId: z.string(),
      Action: z.literal('DeleteInstanceEventWindow'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteInstanceEventWindow = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteInstanceEventWindow',
    description:
      '<p>Deletes the specified event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteInstanceEventWindow'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
