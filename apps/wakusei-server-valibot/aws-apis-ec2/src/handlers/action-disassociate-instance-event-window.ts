import { os } from '@orpc/server'
import * as v from 'valibot'
import { DedicatedHostIdListSchema, InstanceIdListSchema, TagListSchema } from '../components'

export const getActionDisassociateInstanceEventWindow = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateInstanceEventWindow',
    description:
      '<p>Disassociates one or more targets from an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      InstanceEventWindowId: v.string(),
      AssociationTarget: v.pipe(
        v.partial(
          v.object({
            InstanceIds: v.intersect([
              InstanceIdListSchema,
              v.pipe(
                v.any(),
                v.description('The IDs of the instances to disassociate from the event window.'),
              ),
            ]),
            InstanceTags: v.intersect([
              TagListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
                ),
              ),
            ]),
            DedicatedHostIds: v.intersect([
              DedicatedHostIdListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The IDs of the Dedicated Hosts to disassociate from the event window.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The targets to disassociate from the specified event window.'),
      ),
      Action: v.literal('DisassociateInstanceEventWindow'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateInstanceEventWindow = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateInstanceEventWindow',
    description:
      '<p>Disassociates one or more targets from an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DisassociateInstanceEventWindow'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
