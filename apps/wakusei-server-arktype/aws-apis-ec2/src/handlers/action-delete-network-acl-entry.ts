import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteNetworkAclEntry = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkAclEntry',
    description:
      'Deletes the specified ingress or egress entry (rule) from the specified network ACL.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Egress: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      NetworkAclId: type('string'),
      RuleNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'DeleteNetworkAclEntry'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkAclEntry = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkAclEntry',
    description:
      'Deletes the specified ingress or egress entry (rule) from the specified network ACL.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteNetworkAclEntry'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
