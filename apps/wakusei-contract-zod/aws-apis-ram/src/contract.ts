import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceptResourceShareInvitationResponseSchema,
  AssociateResourceSharePermissionResponseSchema,
  AssociateResourceShareResponseSchema,
  CreatePermissionResponseSchema,
  CreatePermissionVersionResponseSchema,
  CreateResourceShareResponseSchema,
  DeletePermissionResponseSchema,
  DeletePermissionVersionResponseSchema,
  DeleteResourceShareResponseSchema,
  DisassociateResourceSharePermissionResponseSchema,
  DisassociateResourceShareResponseSchema,
  EnableSharingWithAwsOrganizationResponseSchema,
  GetPermissionResponseSchema,
  GetResourcePoliciesResponseSchema,
  GetResourceShareAssociationsResponseSchema,
  GetResourceShareInvitationsResponseSchema,
  GetResourceSharesResponseSchema,
  ListPendingInvitationResourcesResponseSchema,
  ListPermissionAssociationsResponseSchema,
  ListPermissionVersionsResponseSchema,
  ListPermissionsResponseSchema,
  ListPrincipalsResponseSchema,
  ListReplacePermissionAssociationsWorkResponseSchema,
  ListResourceSharePermissionsResponseSchema,
  ListResourceTypesResponseSchema,
  ListResourcesResponseSchema,
  PromotePermissionCreatedFromPolicyResponseSchema,
  PromoteResourceShareCreatedFromPolicyResponseSchema,
  RejectResourceShareInvitationResponseSchema,
  ReplacePermissionAssociationsResponseSchema,
  SetDefaultPermissionVersionResponseSchema,
  StringSchema,
  TagFilterSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
  UpdateResourceShareResponseSchema,
} from './components'

export const contract = {
  postAcceptresourceshareinvitation: oc
    .route({
      method: 'POST',
      path: '/acceptresourceshareinvitation',
      description:
        'Accepts an invitation to a resource share from another Amazon Web Services account. After you accept the invitation, the resources included in the resource share are available to interact with in the relevant Amazon Web Services Management Consoles and tools.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceShareInvitationArn: z
          .string()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
          }),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(AcceptResourceShareInvitationResponseSchema),
  postAssociateresourceshare: oc
    .route({
      method: 'POST',
      path: '/associateresourceshare',
      description:
        'Adds the specified list of principals and list of resources to a resource share. Principals that already have access to this resource share immediately receive access to the added resources. Newly added principals immediately receive access to the resources shared in this resource share. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceShareArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add principals or resources to.',
          }),
        resourceArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources that you want to share. This can be <code>null</code> if you want to add only principals.',
          })
          .exactOptional(),
        principals: z
          .array(StringSchema)
          .meta({
            description:
              '<p>Specifies a list of principals to whom you want to the resource share. This can be <code>null</code> if you want to add only resources.</p> <p>What the principals can do with the resources in the share is determined by the RAM permissions that you associate with the resource share. See <a>AssociateResourceSharePermission</a>.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(AssociateResourceShareResponseSchema),
  postAssociateresourcesharepermission: oc
    .route({
      method: 'POST',
      path: '/associateresourcesharepermission',
      description:
        'Adds or replaces the RAM permission for a resource type included in a resource share. You can have exactly one permission associated with each resource type in the resource share. You can add a new RAM permission only if there are currently no resources of that resource type currently in the resource share.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceShareArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share to which you want to add or replace permissions.',
          }),
        permissionArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission to associate with the resource share. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
          }),
        replace: z
          .boolean()
          .meta({
            description:
              "<p>Specifies whether the specified permission should replace the existing permission associated with the resource share. Use <code>true</code> to replace the current permissions. Use <code>false</code> to add the permission to a resource share that currently doesn't have a permission. The default value is <code>false</code>.</p> <note> <p>A resource share can have only one permission per resource type. If a resource share already has a permission for the specified resource type and you don't set <code>replace</code> to <code>true</code> then the operation returns an error. This helps prevent accidental overwriting of a permission.</p> </note>",
          })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
        permissionVersion: z
          .int()
          .meta({
            description:
              "<p>Specifies the version of the RAM permission to associate with the resource share. You can specify <i>only</i> the version that is currently set as the default version for the permission. If you also set the <code>replace</code> pararameter to <code>true</code>, then this operation updates an outdated version of the permission to the current default version.</p> <note> <p>You don't need to specify this parameter because the default behavior is to use the version that is currently set as the default version for the permission. This parameter is supported for backwards compatibility.</p> </note>",
          })
          .exactOptional(),
      }),
    )
    .output(AssociateResourceSharePermissionResponseSchema),
  postCreatepermission: oc
    .route({
      method: 'POST',
      path: '/createpermission',
      description:
        'Creates a customer managed permission for a specified resource type that you can attach to resource shares. It is created in the Amazon Web Services Region in which you call the operation.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z
          .string()
          .regex(/[\w.-]*/)
          .min(1)
          .max(36)
          .meta({
            description:
              'Specifies the name of the customer managed permission. The name must be unique within the Amazon Web Services Region.',
          }),
        resourceType: z
          .string()
          .meta({
            description:
              '<p>Specifies the name of the resource type that this customer managed permission applies to.</p> <p>The format is <code> <i>&lt;service-code&gt;</i>:<i>&lt;resource-type&gt;</i> </code> and is not case sensitive. For example, to specify an Amazon EC2 Subnet, you can use the string <code>ec2:subnet</code>. To see the list of valid values for this parameter, query the <a>ListResourceTypes</a> operation.</p>',
          }),
        policyTemplate: z
          .string()
          .meta({
            description:
              '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
          }),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              'Specifies a list of one or more tag key and value pairs to attach to the permission.',
          })
          .exactOptional(),
      }),
    )
    .output(CreatePermissionResponseSchema),
  postCreatepermissionversion: oc
    .route({
      method: 'POST',
      path: '/createpermissionversion',
      description:
        '<p>Creates a new version of the specified customer managed permission. The new version is automatically set as the default version of the customer managed permission. New resource shares automatically use the default permission. Existing resource shares continue to use their original permission versions, but you can use <a>ReplacePermissionAssociations</a> to update them.</p> <p>If the specified customer managed permission already has the maximum of 5 versions, then you must delete one of the existing versions before you can create a new one.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        permissionArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission you\'re creating a new version for.',
          }),
        policyTemplate: z
          .string()
          .meta({
            description:
              '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
          }),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreatePermissionVersionResponseSchema),
  postCreateresourceshare: oc
    .route({
      method: 'POST',
      path: '/createresourceshare',
      description:
        '<p>Creates a resource share. You can provide a list of the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for the resources that you want to share, a list of principals you want to share the resources with, and the permissions to grant those principals.</p> <note> <p>Sharing a resource makes it available for use by principals outside of the Amazon Web Services account that created the resource. Sharing doesn\'t change any permissions or quotas that apply to the resource in the account that created it.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z.string().meta({ description: 'Specifies the name of the resource share.' }),
        resourceArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies a list of one or more ARNs of the resources to associate with the resource share.',
          })
          .exactOptional(),
        principals: z
          .array(StringSchema)
          .meta({
            description:
              '<p>Specifies a list of one or more principals to associate with the resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              "Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.",
          })
          .exactOptional(),
        allowExternalPrincipals: z
          .boolean()
          .meta({
            description:
              'Specifies whether principals outside your organization in Organizations can be associated with a resource share. A value of <code>true</code> lets you share with individual Amazon Web Services accounts that are <i>not</i> in your organization. A value of <code>false</code> only has meaning if your account is a member of an Amazon Web Services Organization. The default value is <code>true</code>.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
        permissionArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the RAM permission to associate with the resource share. If you do not specify an ARN for the permission, RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateResourceShareResponseSchema),
  deleteDeletepermissionPermissionArn: oc
    .route({
      method: 'DELETE',
      path: '/deletepermission#permissionArn',
      description:
        "Deletes the specified customer managed permission in the Amazon Web Services Region in which you call this operation. You can delete a customer managed permission only if it isn't attached to any resource share. The operation deletes all versions associated with the customer managed permission.",
      successDescription: 'Success',
    })
    .input(z.object({ permissionArn: z.string(), clientToken: z.string().exactOptional() }))
    .output(DeletePermissionResponseSchema),
  deleteDeletepermissionversionPermissionArnPermissionVersion: oc
    .route({
      method: 'DELETE',
      path: '/deletepermissionversion#permissionArn&permissionVersion',
      description:
        '<p>Deletes one version of a customer managed permission. The version you specify must not be attached to any resource share and must not be the default version for the permission.</p> <p>If a customer managed permission has the maximum of 5 versions, then you must delete at least one version before you can create another.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        permissionArn: z.string(),
        permissionVersion: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        clientToken: z.string().exactOptional(),
      }),
    )
    .output(DeletePermissionVersionResponseSchema),
  deleteDeleteresourceshareResourceShareArn: oc
    .route({
      method: 'DELETE',
      path: '/deleteresourceshare#resourceShareArn',
      description:
        "<p>Deletes the specified resource share.</p> <important> <p>This doesn't delete any of the resources that were associated with the resource share; it only stops the sharing of those resources through this resource share.</p> </important>",
      successDescription: 'Success',
    })
    .input(z.object({ resourceShareArn: z.string(), clientToken: z.string().exactOptional() }))
    .output(DeleteResourceShareResponseSchema),
  postDisassociateresourceshare: oc
    .route({
      method: 'POST',
      path: '/disassociateresourceshare',
      description:
        'Removes the specified principals or resources from participating in the specified resource share.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceShareArn: z
          .string()
          .meta({
            description:
              'Specifies <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove resources or principals from.',
          }),
        resourceArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for one or more resources that you want to remove from the resource share. After the operation runs, these resources are no longer shared with principals associated with the resource share.',
          })
          .exactOptional(),
        principals: z
          .array(StringSchema)
          .meta({
            description:
              '<p>Specifies a list of one or more principals that no longer are to have access to the resources in this resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(DisassociateResourceShareResponseSchema),
  postDisassociateresourcesharepermission: oc
    .route({
      method: 'POST',
      path: '/disassociateresourcesharepermission',
      description:
        'Removes a managed permission from a resource share. Permission changes take effect immediately. You can remove a managed permission from a resource share only if there are currently no resources of the relevant resource type currently attached to the resource share.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceShareArn: z
          .string()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove the managed permission from.',
          }),
        permissionArn: z
          .string()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission to disassociate from the resource share. Changes to permissions take effect immediately.',
          }),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(DisassociateResourceSharePermissionResponseSchema),
  postEnablesharingwithawsorganization: oc
    .route({
      method: 'POST',
      path: '/enablesharingwithawsorganization',
      description:
        "<p>Enables resource sharing within your organization in Organizations. This operation creates a service-linked role called <code>AWSServiceRoleForResourceAccessManager</code> that has the IAM managed policy named AWSResourceAccessManagerServiceRolePolicy attached. This role permits RAM to retrieve information about the organization and its structure. This lets you share resources with all of the accounts in the calling account's organization by specifying the organization ID, or all of the accounts in an organizational unit (OU) by specifying the OU ID. Until you enable sharing within the organization, you can specify only individual Amazon Web Services accounts, or for supported resource types, IAM roles and users.</p> <p>You must call this operation from an IAM role or user in the organization's management account.</p> <p/>",
      successDescription: 'Success',
    })
    .output(EnableSharingWithAwsOrganizationResponseSchema),
  postGetpermission: oc
    .route({
      method: 'POST',
      path: '/getpermission',
      description: 'Retrieves the contents of a managed permission in JSON format.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        permissionArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission whose contents you want to retrieve. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
          }),
        permissionVersion: z
          .int()
          .meta({
            description:
              "<p>Specifies the version number of the RAM permission to retrieve. If you don't specify this parameter, the operation retrieves the default version.</p> <p>To see the list of available versions, use <a>ListPermissionVersions</a>.</p>",
          })
          .exactOptional(),
      }),
    )
    .output(GetPermissionResponseSchema),
  postGetresourcepolicies: oc
    .route({
      method: 'POST',
      path: '/getresourcepolicies',
      description:
        'Retrieves the resource policies for the specified resources that you own and have shared.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
          }),
        principal: z.string().meta({ description: 'Specifies the principal.' }).exactOptional(),
      }),
    )
    .output(GetResourcePoliciesResponseSchema),
  postGetresourceshareassociations: oc
    .route({
      method: 'POST',
      path: '/getresourceshareassociations',
      description:
        'Retrieves the lists of resources and principals that associated for resource shares that you own.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        associationType: z
          .enum(['PRINCIPAL', 'RESOURCE'])
          .meta({
            description:
              '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
          }),
        resourceShareArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
          })
          .exactOptional(),
        resourceArn: z
          .string()
          .meta({
            description:
              '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
          })
          .exactOptional(),
        principal: z
          .string()
          .meta({
            description:
              '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
          })
          .exactOptional(),
        associationStatus: z
          .enum(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED'])
          .meta({
            description:
              'Specifies that you want to retrieve only associations that have this status.',
          })
          .exactOptional(),
      }),
    )
    .output(GetResourceShareAssociationsResponseSchema),
  postGetresourceshareinvitations: oc
    .route({
      method: 'POST',
      path: '/getresourceshareinvitations',
      description:
        'Retrieves details about invitations that you have received for resource shares.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceShareInvitationArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
          })
          .exactOptional(),
        resourceShareArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
          })
          .exactOptional(),
      }),
    )
    .output(GetResourceShareInvitationsResponseSchema),
  postGetresourceshares: oc
    .route({
      method: 'POST',
      path: '/getresourceshares',
      description:
        'Retrieves details about the resource shares that you own or that are shared with you.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceShareArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
          })
          .exactOptional(),
        resourceShareStatus: z
          .enum(['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED'])
          .meta({
            description:
              'Specifies that you want to retrieve details of only those resource shares that have this status.',
          })
          .exactOptional(),
        resourceOwner: z
          .enum(['SELF', 'OTHER-ACCOUNTS'])
          .meta({
            description:
              '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
          }),
        name: z
          .string()
          .meta({
            description:
              'Specifies the name of an individual resource share that you want to retrieve details about.',
          })
          .exactOptional(),
        tagFilters: z
          .array(TagFilterSchema)
          .meta({
            description:
              'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
          })
          .exactOptional(),
        permissionArn: z
          .string()
          .meta({
            description:
              'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
          })
          .exactOptional(),
        permissionVersion: z
          .int()
          .meta({
            description:
              'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
          })
          .exactOptional(),
      }),
    )
    .output(GetResourceSharesResponseSchema),
  postListpendinginvitationresources: oc
    .route({
      method: 'POST',
      path: '/listpendinginvitationresources',
      description:
        "Lists the resources in a resource share that is shared with you but for which the invitation is still <code>PENDING</code>. That means that you haven't accepted or rejected the invitation and the invitation hasn't expired.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceShareInvitationArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
          }),
        resourceRegionScope: z
          .enum(['ALL', 'REGIONAL', 'GLOBAL'])
          .meta({
            description:
              '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListPendingInvitationResourcesResponseSchema),
  postListpermissionassociations: oc
    .route({
      method: 'POST',
      path: '/listpermissionassociations',
      description:
        'Lists information about the managed permission and its associations to any resource shares that use this managed permission. This lets you see which resource shares use which versions of the specified managed permission.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        permissionArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
          })
          .exactOptional(),
        permissionVersion: z
          .int()
          .meta({
            description:
              "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
          })
          .exactOptional(),
        associationStatus: z
          .enum(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED'])
          .meta({
            description:
              'Specifies that you want to list only those associations with resource shares that match this status.',
          })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({
            description:
              'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
          })
          .exactOptional(),
        featureSet: z
          .enum(['CREATED_FROM_POLICY', 'PROMOTING_TO_STANDARD', 'STANDARD'])
          .meta({
            description:
              'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
          })
          .exactOptional(),
        defaultVersion: z
          .boolean()
          .meta({
            description:
              '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListPermissionAssociationsResponseSchema),
  postListpermissionversions: oc
    .route({
      method: 'POST',
      path: '/listpermissionversions',
      description: 'Lists the available versions of the specified RAM permission.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        permissionArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
          }),
      }),
    )
    .output(ListPermissionVersionsResponseSchema),
  postListpermissions: oc
    .route({
      method: 'POST',
      path: '/listpermissions',
      description:
        'Retrieves a list of available RAM permissions that you can use for the supported resource types. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceType: z
          .string()
          .meta({
            description:
              '<p>Specifies that you want to list only those permissions that apply to the specified resource type. This parameter is not case sensitive.</p> <p>For example, to list only permissions that apply to Amazon EC2 subnets, specify <code>ec2:subnet</code>. You can use the <a>ListResourceTypes</a> operation to get the specific string required.</p>',
          })
          .exactOptional(),
        permissionType: z
          .enum(['ALL', 'AWS_MANAGED', 'CUSTOMER_MANAGED'])
          .meta({
            description:
              "<p>Specifies that you want to list only permissions of this type:</p> <ul> <li> <p> <code>AWS</code> – returns only Amazon Web Services managed permissions.</p> </li> <li> <p> <code>LOCAL</code> – returns only customer managed permissions</p> </li> <li> <p> <code>ALL</code> – returns both Amazon Web Services managed permissions and customer managed permissions.</p> </li> </ul> <p>If you don't specify this parameter, the default is <code>All</code>.</p>",
          })
          .exactOptional(),
      }),
    )
    .output(ListPermissionsResponseSchema),
  postListprincipals: oc
    .route({
      method: 'POST',
      path: '/listprincipals',
      description:
        'Lists the principals that you are sharing resources with or that are sharing resources with you.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceOwner: z
          .enum(['SELF', 'OTHER-ACCOUNTS'])
          .meta({
            description:
              '<p>Specifies that you want to list information for only resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – principals that your account is sharing resources with</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – principals that are sharing resources with your account</p> </li> </ul>',
          }),
        resourceArn: z
          .string()
          .meta({
            description:
              'Specifies that you want to list principal information for the resource share with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
          })
          .exactOptional(),
        principals: z
          .array(StringSchema)
          .meta({
            description:
              '<p>Specifies that you want to list information for only the listed principals.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
          })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({
            description:
              '<p>Specifies that you want to list information for only principals associated with resource shares that include the specified resource type.</p> <p>For a list of valid values, query the <a>ListResourceTypes</a> operation.</p>',
          })
          .exactOptional(),
        resourceShareArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies that you want to list information for only principals associated with the resource shares specified by a list the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(ListPrincipalsResponseSchema),
  postListreplacepermissionassociationswork: oc
    .route({
      method: 'POST',
      path: '/listreplacepermissionassociationswork',
      description:
        'Retrieves the current status of the asynchronous tasks performed by RAM when you perform the <a>ReplacePermissionAssociationsWork</a> operation.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        workIds: z
          .array(StringSchema)
          .meta({
            description:
              'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
          })
          .exactOptional(),
        status: z
          .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED'])
          .meta({
            description:
              'Specifies that you want to see only the details about requests with a status that matches this value.',
          })
          .exactOptional(),
      }),
    )
    .output(ListReplacePermissionAssociationsWorkResponseSchema),
  postListresourcesharepermissions: oc
    .route({
      method: 'POST',
      path: '/listresourcesharepermissions',
      description: 'Lists the RAM permissions that are associated with a resource share.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceShareArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
          }),
      }),
    )
    .output(ListResourceSharePermissionsResponseSchema),
  postListresourcetypes: oc
    .route({
      method: 'POST',
      path: '/listresourcetypes',
      description: 'Lists the resource types that can be shared by RAM.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceRegionScope: z
          .enum(['ALL', 'REGIONAL', 'GLOBAL'])
          .meta({
            description:
              '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListResourceTypesResponseSchema),
  postListresources: oc
    .route({
      method: 'POST',
      path: '/listresources',
      description:
        'Lists the resources that you added to a resource share or the resources that are shared with you.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceOwner: z
          .enum(['SELF', 'OTHER-ACCOUNTS'])
          .meta({
            description:
              '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
          }),
        principal: z
          .string()
          .meta({
            description:
              'Specifies that you want to list only the resource shares that are associated with the specified principal.',
          })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({
            description:
              '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
          })
          .exactOptional(),
        resourceArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
          })
          .exactOptional(),
        resourceShareArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
          })
          .exactOptional(),
        resourceRegionScope: z
          .enum(['ALL', 'REGIONAL', 'GLOBAL'])
          .meta({
            description:
              '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListResourcesResponseSchema),
  postPromotepermissioncreatedfrompolicy: oc
    .route({
      method: 'POST',
      path: '/promotepermissioncreatedfrompolicy',
      description:
        "<p>When you attach a resource-based policy to a resource, RAM automatically creates a resource share of <code>featureSet</code>=<code>CREATED_FROM_POLICY</code> with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM.</p> <p>This operation creates a separate, fully manageable customer managed permission that has the same IAM permissions as the original resource-based policy. You can associate this customer managed permission to any resource shares.</p> <p>Before you use <a>PromoteResourceShareCreatedFromPolicy</a>, you should first run this operation to ensure that you have an appropriate customer managed permission that can be associated with the promoted resource share.</p> <note> <ul> <li> <p>The original <code>CREATED_FROM_POLICY</code> policy isn't deleted, and resource shares using that original policy aren't automatically updated.</p> </li> <li> <p>You can't modify a <code>CREATED_FROM_POLICY</code> resource share so you can't associate the new customer managed permission by using <code>ReplacePermsissionAssociations</code>. However, if you use <a>PromoteResourceShareCreatedFromPolicy</a>, that operation automatically associates the fully manageable customer managed permission to the newly promoted <code>STANDARD</code> resource share.</p> </li> <li> <p>After you promote a resource share, if the original <code>CREATED_FROM_POLICY</code> managed permission has no other associations to A resource share, then RAM automatically deletes it.</p> </li> </ul> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        permissionArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the <code>CREATED_FROM_POLICY</code> permission that you want to promote. You can get this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> by calling the <a>ListResourceSharePermissions</a> operation.',
          }),
        name: z
          .string()
          .meta({ description: 'Specifies a name for the promoted customer managed permission.' }),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(PromotePermissionCreatedFromPolicyResponseSchema),
  postPromoteresourcesharecreatedfrompolicyResourceShareArn: oc
    .route({
      method: 'POST',
      path: '/promoteresourcesharecreatedfrompolicy#resourceShareArn',
      description:
        "<p>When you attach a resource-based policy to a resource, RAM automatically creates a resource share of <code>featureSet</code>=<code>CREATED_FROM_POLICY</code> with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM.</p> <p>This operation promotes the resource share to a <code>STANDARD</code> resource share that is fully manageable in RAM. When you promote a resource share, you can then manage the resource share in RAM and it becomes visible to all of the principals you shared it with.</p> <important> <p>Before you perform this operation, you should first run <a>PromotePermissionCreatedFromPolicy</a>to ensure that you have an appropriate customer managed permission that can be associated with this resource share after its is promoted. If this operation can't find a managed permission that exactly matches the existing <code>CREATED_FROM_POLICY</code> permission, then this operation fails.</p> </important>",
      successDescription: 'Success',
    })
    .input(z.object({ resourceShareArn: z.string() }))
    .output(PromoteResourceShareCreatedFromPolicyResponseSchema),
  postRejectresourceshareinvitation: oc
    .route({
      method: 'POST',
      path: '/rejectresourceshareinvitation',
      description:
        'Rejects an invitation to a resource share from another Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceShareInvitationArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to reject.',
          }),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(RejectResourceShareInvitationResponseSchema),
  postReplacepermissionassociations: oc
    .route({
      method: 'POST',
      path: '/replacepermissionassociations',
      description:
        '<p>Updates all resource shares that use a managed permission to a different managed permission. This operation always applies the default version of the target managed permission. You can optionally specify that the update applies to only resource shares that currently use a specified version. This enables you to update to the latest version, without changing the which managed permission is used.</p> <p>You can use this operation to update all of your resource shares to use the current default version of the permission by specifying the same value for the <code>fromPermissionArn</code> and <code>toPermissionArn</code> parameters.</p> <p>You can use the optional <code>fromPermissionVersion</code> parameter to update only those resources that use a specified version of the managed permission to the new managed permission.</p> <important> <p>To successfully perform this operation, you must have permission to update the resource-based policy on all affected resource types.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        fromPermissionArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
          }),
        fromPermissionVersion: z
          .int()
          .meta({
            description:
              'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
          })
          .exactOptional(),
        toPermissionArn: z
          .string()
          .meta({
            description:
              '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
          }),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ReplacePermissionAssociationsResponseSchema),
  postSetdefaultpermissionversion: oc
    .route({
      method: 'POST',
      path: '/setdefaultpermissionversion',
      description:
        'Designates the specified version number as the default version for the specified customer managed permission. New resource shares automatically use this new default permission. Existing resource shares continue to use their original permission version, but you can use <a>ReplacePermissionAssociations</a> to update them.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        permissionArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
          }),
        permissionVersion: z
          .int()
          .meta({
            description:
              'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
          }),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(SetDefaultPermissionVersionResponseSchema),
  postTagresource: oc
    .route({
      method: 'POST',
      path: '/tagresource',
      description:
        '<p>Adds the specified tag keys and values to a resource share or managed permission. If you choose a resource share, the tags are attached to only the resource share, not to the resources that are in the resource share.</p> <p>The tags on a managed permission are the same for all versions of the managed permission.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceShareArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
          }),
        resourceArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
          })
          .exactOptional(),
      }),
    )
    .output(TagResourceResponseSchema),
  postUntagresource: oc
    .route({
      method: 'POST',
      path: '/untagresource',
      description:
        'Removes the specified tag key and value pairs from the specified resource share or managed permission.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceShareArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
          })
          .exactOptional(),
        tagKeys: z
          .array(TagKeySchema)
          .meta({
            description: 'Specifies a list of one or more tag keys that you want to remove.',
          }),
        resourceArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
          })
          .exactOptional(),
      }),
    )
    .output(UntagResourceResponseSchema),
  postUpdateresourceshare: oc
    .route({
      method: 'POST',
      path: '/updateresourceshare',
      description: 'Modifies some of the properties of the specified resource share.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceShareArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
          }),
        name: z
          .string()
          .meta({
            description:
              'If specified, the new name that you want to attach to the resource share.',
          })
          .exactOptional(),
        allowExternalPrincipals: z
          .boolean()
          .meta({
            description:
              'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateResourceShareResponseSchema),
}
