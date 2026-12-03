import { os } from '@orpc/server'
import * as z from 'zod'
import { DeregisterResourceResponseSchema } from '../components'

export const postDeregisterResource = os
  .route({
    method: 'POST',
    path: '/DeregisterResource',
    description:
      '<p>Deregisters the resource as managed by the Data Catalog.</p> <p>When you deregister a path, Lake Formation removes the path from the inline policy attached to your service-linked role.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z
        .string()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
        }),
    }),
  )
  .output(DeregisterResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
