import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          InstanceArn: z.intersection(
            InstanceArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
              }),
          ),
          PermissionSetArn: z.intersection(
            PermissionSetArnSchema,
            z.any().meta({ description: 'The ARN of the <code>PermissionSet</code>. ' }),
          ),
        }),
      )
      .output(ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
