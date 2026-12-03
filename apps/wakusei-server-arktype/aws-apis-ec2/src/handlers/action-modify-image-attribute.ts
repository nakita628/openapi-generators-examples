import { os } from '@orpc/server'
import { type } from 'arktype'
import { LaunchPermissionListSchema, StringSchema } from '../components'

export const getActionModifyImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyImageAttribute',
    description:
      '<p>Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time.</p> <p>To specify the attribute, you can use the <code>Attribute</code> parameter, or one of the following parameters: <code>Description</code>, <code>ImdsSupport</code>, or <code>LaunchPermission</code>.</p> <p>Images with an Amazon Web Services Marketplace product code cannot be made public.</p> <p>To enable the SriovNetSupport enhanced networking attribute of an image, enable SriovNetSupport on an instance and create an AMI from the instance.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Attribute?': type('string'),
      'Description?': type({
        'Value?': type(StringSchema).and(
          type('unknown').describe('The attribute value. The value is case-sensitive.'),
        ),
      }).describe('Describes a value for a resource attribute that is a String.'),
      ImageId: type('string'),
      'LaunchPermission?': type({
        'Add?': type(LaunchPermissionListSchema).and(
          type('unknown').describe(
            'The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch permissions for the AMI.',
          ),
        ),
        'Remove?': type(LaunchPermissionListSchema).and(
          type('unknown').describe(
            'The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of launch permissions for the AMI.',
          ),
        ),
      }).describe('Describes a launch permission modification.'),
      'OperationType?': type("'add' | 'remove'"),
      'ProductCode?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'UserGroup?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'UserId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Value?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'OrganizationArn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'OrganizationalUnitArn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'ImdsSupport?': type({
        'Value?': type(StringSchema).and(
          type('unknown').describe('The attribute value. The value is case-sensitive.'),
        ),
      }).describe('Describes a value for a resource attribute that is a String.'),
      Action: type("'ModifyImageAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyImageAttribute',
    description:
      '<p>Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time.</p> <p>To specify the attribute, you can use the <code>Attribute</code> parameter, or one of the following parameters: <code>Description</code>, <code>ImdsSupport</code>, or <code>LaunchPermission</code>.</p> <p>Images with an Amazon Web Services Marketplace product code cannot be made public.</p> <p>To enable the SriovNetSupport enhanced networking attribute of an image, enable SriovNetSupport on an instance and create an AMI from the instance.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyImageAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
