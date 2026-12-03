import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPermissionAssociationsResponseSchema } from '../components'

export const postListpermissionassociations = os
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
  .output(ListPermissionAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
