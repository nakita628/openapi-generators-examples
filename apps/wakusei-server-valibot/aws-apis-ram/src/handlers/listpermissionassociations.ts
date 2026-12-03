import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      permissionArn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
          ),
        ),
      ),
      permissionVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
          ),
        ),
      ),
      associationStatus: v.optional(
        v.pipe(
          v.picklist(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED']),
          v.description(
            'Specifies that you want to list only those associations with resource shares that match this status.',
          ),
        ),
      ),
      resourceType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
          ),
        ),
      ),
      featureSet: v.optional(
        v.pipe(
          v.picklist(['CREATED_FROM_POLICY', 'PROMOTING_TO_STANDARD', 'STANDARD']),
          v.description(
            'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
          ),
        ),
      ),
      defaultVersion: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
          ),
        ),
      ),
    }),
  )
  .output(ListPermissionAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
