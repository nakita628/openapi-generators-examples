import { os } from '@orpc/server'
import * as z from 'zod'
import { SecurityGroupRuleUpdateSchema } from '../components'

export const getActionModifySecurityGroupRules = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySecurityGroupRules',
    description: 'Modifies the rules of a security group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GroupId: z.string(),
      SecurityGroupRule: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SecurityGroupRuleUpdateSchema, z.any())),
      ),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifySecurityGroupRules'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('ModifySecurityGroupRules'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
