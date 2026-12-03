import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPermissionVersionsResponseSchema } from '../components'

export const postListpermissionversions = os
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
  .output(ListPermissionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
