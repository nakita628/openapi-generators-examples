import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPermissionsResponseSchema } from '../components'

export const postListpermissions = os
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
  .output(ListPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
