import { os } from '@orpc/server'
import * as v from 'valibot'
import { SecurityGroupRuleUpdateSchema } from '../components'

export const getActionModifySecurityGroupRules = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySecurityGroupRules',
    description: 'Modifies the rules of a security group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GroupId: v.string(),
      SecurityGroupRule: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([SecurityGroupRuleUpdateSchema, v.any()])),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifySecurityGroupRules'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({ Action: v.literal('ModifySecurityGroupRules'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
