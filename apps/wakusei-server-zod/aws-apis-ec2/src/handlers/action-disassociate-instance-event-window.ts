import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InstanceEventWindowId: z.string(),
      AssociationTarget: z
        .object({
          InstanceIds: z
            .intersection(
              InstanceIdListSchema,
              z
                .any()
                .meta({
                  description: 'The IDs of the instances to disassociate from the event window.',
                }),
            )
            .exactOptional(),
          InstanceTags: z
            .intersection(
              TagListSchema,
              z
                .any()
                .meta({
                  description:
                    'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
                }),
            )
            .exactOptional(),
          DedicatedHostIds: z
            .intersection(
              DedicatedHostIdListSchema,
              z
                .any()
                .meta({
                  description:
                    'The IDs of the Dedicated Hosts to disassociate from the event window.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The targets to disassociate from the specified event window.' }),
      Action: z.literal('DisassociateInstanceEventWindow'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DisassociateInstanceEventWindow'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
