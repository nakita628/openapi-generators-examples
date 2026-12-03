import { os } from '@orpc/server'
import { type } from 'arktype'
import { SecurityGroupRuleUpdateSchema } from '../components'

export const getActionModifySecurityGroupRules = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySecurityGroupRules',
    description: 'Modifies the rules of a security group.',
    successDescription: 'Success',
  })
  .input(
    type({
      GroupId: type('string'),
      SecurityGroupRule: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupRuleUpdateSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifySecurityGroupRules'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifySecurityGroupRules = os
  .route({
    method: 'POST',
    path: '/#Action=ModifySecurityGroupRules',
    description: 'Modifies the rules of a security group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifySecurityGroupRules'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
