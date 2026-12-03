import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'permissionArn?': type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
      ),
      'permissionVersion?': type('number.integer').describe(
        "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
      ),
      'associationStatus?': type(
        "'ASSOCIATING' | 'ASSOCIATED' | 'FAILED' | 'DISASSOCIATING' | 'DISASSOCIATED'",
      ).describe(
        'Specifies that you want to list only those associations with resource shares that match this status.',
      ),
      'resourceType?': type('string').describe(
        'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
      ),
      'featureSet?': type("'CREATED_FROM_POLICY' | 'PROMOTING_TO_STANDARD' | 'STANDARD'").describe(
        'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
      ),
      'defaultVersion?': type('boolean').describe(
        '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
      ),
    }),
  )
  .output(ListPermissionAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
