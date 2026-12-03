import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InstanceArnSchema,
  ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema,
  PermissionSetArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetRouter =
  t.router({
    postXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSet: t.procedure
      .input(
        v.object({
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          InstanceArn: v.intersect([
            InstanceArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
              ),
            ),
          ]),
          PermissionSetArn: v.intersect([
            PermissionSetArnSchema,
            v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>. ')),
          ]),
        }),
      )
      .output(ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
