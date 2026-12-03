import { os } from '@orpc/server'
import { type } from 'arktype'
import { DedicatedHostIdListSchema, InstanceIdListSchema, TagListSchema } from '../components'

export const getActionAssociateInstanceEventWindow = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateInstanceEventWindow',
    description:
      '<p>Associates one or more targets with an event window. Only one type of target (instance IDs, Dedicated Host IDs, or tags) can be specified with an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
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
            "The IDs of the instances to associate with the event window. If the instance is on a Dedicated Host, you can't specify the Instance ID parameter; you must use the Dedicated Host ID parameter.",
          ),
        ),
        'InstanceTags?': type(TagListSchema).and(
          type('unknown').describe(
            'The instance tags to associate with the event window. Any instances associated with the tags will be associated with the event window.',
          ),
        ),
        'DedicatedHostIds?': type(DedicatedHostIdListSchema).and(
          type('unknown').describe(
            'The IDs of the Dedicated Hosts to associate with the event window.',
          ),
        ),
      }).describe(
        'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
      ),
      Action: type("'AssociateInstanceEventWindow'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateInstanceEventWindow = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateInstanceEventWindow',
    description:
      '<p>Associates one or more targets with an event window. Only one type of target (instance IDs, Dedicated Host IDs, or tags) can be specified with an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AssociateInstanceEventWindow'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
