import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionReplaceNetworkAclAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceNetworkAclAssociation',
    description:
      '<p>Changes which network ACL a subnet is associated with. By default when you create a subnet, it\'s automatically associated with the default network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>This is an idempotent operation.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      AssociationId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      NetworkAclId: type('string'),
      Action: type("'ReplaceNetworkAclAssociation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceNetworkAclAssociation = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceNetworkAclAssociation',
    description:
      '<p>Changes which network ACL a subnet is associated with. By default when you create a subnet, it\'s automatically associated with the default network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>This is an idempotent operation.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ReplaceNetworkAclAssociation'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
