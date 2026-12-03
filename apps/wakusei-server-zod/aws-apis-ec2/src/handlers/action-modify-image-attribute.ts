import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Attribute: z.string().exactOptional(),
      Description: z
        .object({
          Value: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes a value for a resource attribute that is a String.' })
        .exactOptional(),
      ImageId: z.string(),
      LaunchPermission: z
        .object({
          Add: z
            .intersection(
              LaunchPermissionListSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch permissions for the AMI.',
                }),
            )
            .exactOptional(),
          Remove: z
            .intersection(
              LaunchPermissionListSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of launch permissions for the AMI.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes a launch permission modification.' })
        .exactOptional(),
      OperationType: z.enum(['add', 'remove']).exactOptional(),
      ProductCode: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      UserGroup: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      UserId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Value: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      OrganizationArn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      OrganizationalUnitArn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      ImdsSupport: z
        .object({
          Value: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes a value for a resource attribute that is a String.' })
        .exactOptional(),
      Action: z.literal('ModifyImageAttribute'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('ModifyImageAttribute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
