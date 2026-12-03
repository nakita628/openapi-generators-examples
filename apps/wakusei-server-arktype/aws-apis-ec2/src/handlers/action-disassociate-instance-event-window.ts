import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      InstanceEventWindowId: type('string'),
      AssociationTarget: type({
        'InstanceIds?': type(InstanceIdListSchema).and(
          type('unknown').describe(
            'The IDs of the instances to disassociate from the event window.',
          ),
        ),
        'InstanceTags?': type(TagListSchema).and(
          type('unknown').describe(
            'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
          ),
        ),
        'DedicatedHostIds?': type(DedicatedHostIdListSchema).and(
          type('unknown').describe(
            'The IDs of the Dedicated Hosts to disassociate from the event window.',
          ),
        ),
      }).describe('The targets to disassociate from the specified event window.'),
      Action: type("'DisassociateInstanceEventWindow'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DisassociateInstanceEventWindow'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
