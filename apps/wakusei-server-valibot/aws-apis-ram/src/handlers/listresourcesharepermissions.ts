import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListResourceSharePermissionsResponseSchema } from '../components'

export const postListresourcesharepermissions = os
  .route({
    method: 'POST',
    path: '/listresourcesharepermissions',
    description: 'Lists the RAM permissions that are associated with a resource share.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      resourceShareArn: v.pipe(
        v.string(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
        ),
      ),
    }),
  )
  .output(ListResourceSharePermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
