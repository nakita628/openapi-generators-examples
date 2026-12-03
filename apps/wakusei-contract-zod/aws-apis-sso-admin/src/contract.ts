import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountIdSchema,
  AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema,
  AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema,
  AttachManagedPolicyToPermissionSetRequestSchema,
  AttachManagedPolicyToPermissionSetResponseSchema,
  CreateAccountAssignmentRequestSchema,
  CreateAccountAssignmentResponseSchema,
  CreateInstanceAccessControlAttributeConfigurationRequestSchema,
  CreateInstanceAccessControlAttributeConfigurationResponseSchema,
  CreatePermissionSetRequestSchema,
  CreatePermissionSetResponseSchema,
  DeleteAccountAssignmentRequestSchema,
  DeleteAccountAssignmentResponseSchema,
  DeleteInlinePolicyFromPermissionSetRequestSchema,
  DeleteInlinePolicyFromPermissionSetResponseSchema,
  DeleteInstanceAccessControlAttributeConfigurationRequestSchema,
  DeleteInstanceAccessControlAttributeConfigurationResponseSchema,
  DeletePermissionSetRequestSchema,
  DeletePermissionSetResponseSchema,
  DeletePermissionsBoundaryFromPermissionSetRequestSchema,
  DeletePermissionsBoundaryFromPermissionSetResponseSchema,
  DescribeAccountAssignmentCreationStatusRequestSchema,
  DescribeAccountAssignmentCreationStatusResponseSchema,
  DescribeAccountAssignmentDeletionStatusRequestSchema,
  DescribeAccountAssignmentDeletionStatusResponseSchema,
  DescribeInstanceAccessControlAttributeConfigurationRequestSchema,
  DescribeInstanceAccessControlAttributeConfigurationResponseSchema,
  DescribePermissionSetProvisioningStatusRequestSchema,
  DescribePermissionSetProvisioningStatusResponseSchema,
  DescribePermissionSetRequestSchema,
  DescribePermissionSetResponseSchema,
  DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema,
  DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema,
  DetachManagedPolicyFromPermissionSetRequestSchema,
  DetachManagedPolicyFromPermissionSetResponseSchema,
  GetInlinePolicyForPermissionSetRequestSchema,
  GetInlinePolicyForPermissionSetResponseSchema,
  GetPermissionsBoundaryForPermissionSetRequestSchema,
  GetPermissionsBoundaryForPermissionSetResponseSchema,
  InstanceArnSchema,
  ListAccountAssignmentCreationStatusResponseSchema,
  ListAccountAssignmentDeletionStatusResponseSchema,
  ListAccountAssignmentsResponseSchema,
  ListAccountsForProvisionedPermissionSetResponseSchema,
  ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema,
  ListInstancesResponseSchema,
  ListManagedPoliciesInPermissionSetResponseSchema,
  ListPermissionSetProvisioningStatusResponseSchema,
  ListPermissionSetsProvisionedToAccountResponseSchema,
  ListPermissionSetsResponseSchema,
  ListTagsForResourceResponseSchema,
  OperationStatusFilterSchema,
  PermissionSetArnSchema,
  ProvisionPermissionSetRequestSchema,
  ProvisionPermissionSetResponseSchema,
  ProvisioningStatusSchema,
  PutInlinePolicyToPermissionSetRequestSchema,
  PutInlinePolicyToPermissionSetResponseSchema,
  PutPermissionsBoundaryToPermissionSetRequestSchema,
  PutPermissionsBoundaryToPermissionSetResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TaggableResourceArnSchema,
  TargetIdSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateInstanceAccessControlAttributeConfigurationRequestSchema,
  UpdateInstanceAccessControlAttributeConfigurationResponseSchema,
  UpdatePermissionSetRequestSchema,
  UpdatePermissionSetResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
      description:
        'Attaches the specified customer managed policy to the specified <a>PermissionSet</a>.',
      successDescription: 'Success',
    })
    .input(AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema)
    .output(AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet',
      description:
        '<p>Attaches an AWS managed policy ARN to a permission set.</p> <note> <p>If the permission set is already referenced by one or more account assignments, you will need to call <code> <a>ProvisionPermissionSet</a> </code> after this operation. Calling <code>ProvisionPermissionSet</code> applies the corresponding IAM policy updates to all assigned accounts.</p> </note>',
      successDescription: 'Success',
    })
    .input(AttachManagedPolicyToPermissionSetRequestSchema)
    .output(AttachManagedPolicyToPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceCreateAccountAssignment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.CreateAccountAssignment',
      description:
        '<p>Assigns access to a principal for a specified AWS account using a specified permission set.</p> <note> <p>The term <i>principal</i> here refers to a user or group that is defined in IAM Identity Center.</p> </note> <note> <p>As part of a successful <code>CreateAccountAssignment</code> call, the specified permission set will automatically be provisioned to the account in the form of an IAM policy. That policy is attached to the IAM role created in IAM Identity Center. If the permission set is subsequently updated, the corresponding IAM policies attached to roles in your accounts will not be updated automatically. In this case, you must call <code> <a>ProvisionPermissionSet</a> </code> to make these updates.</p> </note> <note> <p> After a successful response, call <code>DescribeAccountAssignmentCreationStatus</code> to describe the status of an assignment creation request. </p> </note>',
      successDescription: 'Success',
    })
    .input(CreateAccountAssignmentRequestSchema)
    .output(CreateAccountAssignmentResponseSchema),
  postXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
      description:
        '<p>Enables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance. You can also specify new attributes to add to your ABAC configuration during the enabling process. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.</p> <note> <p>After a successful response, call <code>DescribeInstanceAccessControlAttributeConfiguration</code> to validate that <code>InstanceAccessControlAttributeConfiguration</code> was created.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateInstanceAccessControlAttributeConfigurationRequestSchema)
    .output(CreateInstanceAccessControlAttributeConfigurationResponseSchema),
  postXAmzTargetSWBExternalServiceCreatePermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.CreatePermissionSet',
      description:
        '<p>Creates a permission set within a specified IAM Identity Center instance.</p> <note> <p>To grant users and groups access to AWS account resources, use <code> <a>CreateAccountAssignment</a> </code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreatePermissionSetRequestSchema)
    .output(CreatePermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceDeleteAccountAssignment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DeleteAccountAssignment',
      description:
        "<p>Deletes a principal's access from a specified AWS account using a specified permission set.</p> <note> <p>After a successful response, call <code>DescribeAccountAssignmentCreationStatus</code> to describe the status of an assignment deletion request.</p> </note>",
      successDescription: 'Success',
    })
    .input(DeleteAccountAssignmentRequestSchema)
    .output(DeleteAccountAssignmentResponseSchema),
  postXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet',
      description: 'Deletes the inline policy from a specified permission set.',
      successDescription: 'Success',
    })
    .input(DeleteInlinePolicyFromPermissionSetRequestSchema)
    .output(DeleteInlinePolicyFromPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
      description:
        'Disables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance and deletes all of the attribute mappings that have been configured. Once deleted, any attributes that are received from an identity source and any custom attributes you have previously configured will not be passed. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.',
      successDescription: 'Success',
    })
    .input(DeleteInstanceAccessControlAttributeConfigurationRequestSchema)
    .output(DeleteInstanceAccessControlAttributeConfigurationResponseSchema),
  postXAmzTargetSWBExternalServiceDeletePermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DeletePermissionSet',
      description: 'Deletes the specified permission set.',
      successDescription: 'Success',
    })
    .input(DeletePermissionSetRequestSchema)
    .output(DeletePermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet',
      description: 'Deletes the permissions boundary from a specified <a>PermissionSet</a>.',
      successDescription: 'Success',
    })
    .input(DeletePermissionsBoundaryFromPermissionSetRequestSchema)
    .output(DeletePermissionsBoundaryFromPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
      description: 'Describes the status of the assignment creation request.',
      successDescription: 'Success',
    })
    .input(DescribeAccountAssignmentCreationStatusRequestSchema)
    .output(DescribeAccountAssignmentCreationStatusResponseSchema),
  postXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
      description: 'Describes the status of the assignment deletion request.',
      successDescription: 'Success',
    })
    .input(DescribeAccountAssignmentDeletionStatusRequestSchema)
    .output(DescribeAccountAssignmentDeletionStatusResponseSchema),
  postXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration',
      description:
        'Returns the list of IAM Identity Center identity store attributes that have been configured to work with attributes-based access control (ABAC) for the specified IAM Identity Center instance. This will not return attributes configured and sent by an external identity provider. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.',
      successDescription: 'Success',
    })
    .input(DescribeInstanceAccessControlAttributeConfigurationRequestSchema)
    .output(DescribeInstanceAccessControlAttributeConfigurationResponseSchema),
  postXAmzTargetSWBExternalServiceDescribePermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DescribePermissionSet',
      description: 'Gets the details of the permission set.',
      successDescription: 'Success',
    })
    .input(DescribePermissionSetRequestSchema)
    .output(DescribePermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus',
      description: 'Describes the status for the given permission set provisioning request.',
      successDescription: 'Success',
    })
    .input(DescribePermissionSetProvisioningStatusRequestSchema)
    .output(DescribePermissionSetProvisioningStatusResponseSchema),
  postXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
      description:
        'Detaches the specified customer managed policy from the specified <a>PermissionSet</a>.',
      successDescription: 'Success',
    })
    .input(DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema)
    .output(DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet',
      description:
        'Detaches the attached AWS managed policy ARN from the specified permission set.',
      successDescription: 'Success',
    })
    .input(DetachManagedPolicyFromPermissionSetRequestSchema)
    .output(DetachManagedPolicyFromPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet',
      description: 'Obtains the inline policy assigned to the permission set.',
      successDescription: 'Success',
    })
    .input(GetInlinePolicyForPermissionSetRequestSchema)
    .output(GetInlinePolicyForPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet',
      description: 'Obtains the permissions boundary for a specified <a>PermissionSet</a>.',
      successDescription: 'Success',
    })
    .input(GetPermissionsBoundaryForPermissionSetRequestSchema)
    .output(GetPermissionsBoundaryForPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus',
      description:
        'Lists the status of the AWS account assignment creation requests for a specified IAM Identity Center instance.',
      successDescription: 'Success',
    })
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
                'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            }),
        ),
        Filter: z
          .intersection(
            OperationStatusFilterSchema,
            z.any().meta({ description: 'Filters results based on the passed attribute value.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAccountAssignmentCreationStatusResponseSchema),
  postXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
      description:
        'Lists the status of the AWS account assignment deletion requests for a specified IAM Identity Center instance.',
      successDescription: 'Success',
    })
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
                'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            }),
        ),
        Filter: z
          .intersection(
            OperationStatusFilterSchema,
            z.any().meta({ description: 'Filters results based on the passed attribute value.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAccountAssignmentDeletionStatusResponseSchema),
  postXAmzTargetSWBExternalServiceListAccountAssignments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListAccountAssignments',
      description:
        'Lists the assignee of the specified AWS account with the specified permission set.',
      successDescription: 'Success',
    })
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
                'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            }),
        ),
        AccountId: z.intersection(
          TargetIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the AWS account from which to list the assignments.',
            }),
        ),
        PermissionSetArn: z.intersection(
          PermissionSetArnSchema,
          z
            .any()
            .meta({ description: 'The ARN of the permission set from which to list assignments.' }),
        ),
      }),
    )
    .output(ListAccountAssignmentsResponseSchema),
  postXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet',
      description: 'Lists all the AWS accounts where the specified permission set is provisioned.',
      successDescription: 'Success',
    })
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
                'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            }),
        ),
        PermissionSetArn: z.intersection(
          PermissionSetArnSchema,
          z
            .any()
            .meta({
              description:
                'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
            }),
        ),
        ProvisioningStatus: z
          .intersection(
            ProvisioningStatusSchema,
            z
              .any()
              .meta({ description: 'The permission set provisioning status for an AWS account.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAccountsForProvisionedPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
      description:
        'Lists all customer managed policies attached to a specified <a>PermissionSet</a>.',
      successDescription: 'Success',
    })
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
    .output(ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceListInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListInstances',
      description: 'Lists the IAM Identity Center instances that the caller has access to.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListInstancesResponseSchema),
  postXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet',
      description: 'Lists the AWS managed policy that is attached to a specified permission set.',
      successDescription: 'Success',
    })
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
                'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            }),
        ),
        PermissionSetArn: z.intersection(
          PermissionSetArnSchema,
          z
            .any()
            .meta({
              description:
                'The ARN of the <a>PermissionSet</a> whose managed policies will be listed.',
            }),
        ),
      }),
    )
    .output(ListManagedPoliciesInPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus',
      description:
        'Lists the status of the permission set provisioning requests for a specified IAM Identity Center instance.',
      successDescription: 'Success',
    })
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
                'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            }),
        ),
        Filter: z
          .intersection(
            OperationStatusFilterSchema,
            z.any().meta({ description: 'Filters results based on the passed attribute value.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPermissionSetProvisioningStatusResponseSchema),
  postXAmzTargetSWBExternalServiceListPermissionSets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListPermissionSets',
      description: 'Lists the <a>PermissionSet</a>s in an IAM Identity Center instance.',
      successDescription: 'Success',
    })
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
                'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            }),
        ),
      }),
    )
    .output(ListPermissionSetsResponseSchema),
  postXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount',
      description: 'Lists all the permission sets that are provisioned to a specified AWS account.',
      successDescription: 'Success',
    })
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
                'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            }),
        ),
        AccountId: z.intersection(
          AccountIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the AWS account from which to list the assignments.',
            }),
        ),
        ProvisioningStatus: z
          .intersection(
            ProvisioningStatusSchema,
            z
              .any()
              .meta({
                description: 'The status object for the permission set provisioning operation.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPermissionSetsProvisionedToAccountResponseSchema),
  postXAmzTargetSWBExternalServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ListTagsForResource',
      description: 'Lists the tags that are attached to a specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        InstanceArn: z.intersection(
          InstanceArnSchema,
          z
            .any()
            .meta({
              description:
                'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            }),
        ),
        ResourceArn: z.intersection(
          TaggableResourceArnSchema,
          z.any().meta({ description: 'The ARN of the resource with the tags to be listed.' }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetSWBExternalServiceProvisionPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.ProvisionPermissionSet',
      description:
        'The process by which a specified permission set is provisioned to the specified target.',
      successDescription: 'Success',
    })
    .input(ProvisionPermissionSetRequestSchema)
    .output(ProvisionPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet',
      description:
        '<p>Attaches an inline policy to a permission set.</p> <note> <p>If the permission set is already referenced by one or more account assignments, you will need to call <code> <a>ProvisionPermissionSet</a> </code> after this action to apply the corresponding IAM policy updates to all assigned accounts.</p> </note>',
      successDescription: 'Success',
    })
    .input(PutInlinePolicyToPermissionSetRequestSchema)
    .output(PutInlinePolicyToPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
      description:
        'Attaches an AWS managed or customer managed policy to the specified <a>PermissionSet</a> as a permissions boundary.',
      successDescription: 'Success',
    })
    .input(PutPermissionsBoundaryToPermissionSetRequestSchema)
    .output(PutPermissionsBoundaryToPermissionSetResponseSchema),
  postXAmzTargetSWBExternalServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.TagResource',
      description: 'Associates a set of tags with a specified resource.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetSWBExternalServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.UntagResource',
      description: 'Disassociates a set of tags from a specified resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
      description:
        'Updates the IAM Identity Center identity store attributes that you can use with the IAM Identity Center instance for attributes-based access control (ABAC). When using an external identity provider as an identity source, you can pass attributes through the SAML assertion as an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center replaces the attribute value with the value from the IAM Identity Center identity store. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.',
      successDescription: 'Success',
    })
    .input(UpdateInstanceAccessControlAttributeConfigurationRequestSchema)
    .output(UpdateInstanceAccessControlAttributeConfigurationResponseSchema),
  postXAmzTargetSWBExternalServiceUpdatePermissionSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.UpdatePermissionSet',
      description: 'Updates an existing permission set.',
      successDescription: 'Success',
    })
    .input(UpdatePermissionSetRequestSchema)
    .output(UpdatePermissionSetResponseSchema),
}
