import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetTypeDefaultVersion = os
  .route({
    method: 'GET',
    path: '/#Action=SetTypeDefaultVersion',
    description:
      'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Arn: z
        .string()
        .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .max(1024)
        .exactOptional(),
      Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
      TypeName: z
        .string()
        .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .min(10)
        .max(204)
        .exactOptional(),
      VersionId: z
        .string()
        .regex(/[A-Za-z0-9-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      Action: z.literal('SetTypeDefaultVersion'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetTypeDefaultVersion = os
  .route({
    method: 'POST',
    path: '/#Action=SetTypeDefaultVersion',
    description:
      'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('SetTypeDefaultVersion'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
