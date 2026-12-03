import { os } from '@orpc/server'
import * as z from 'zod'

export const postResourceScan = os
  .route({
    method: 'POST',
    path: '/resource/scan',
    description: 'Immediately starts a scan of the policies applied to the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      analyzerArn: z
        .string()
        .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
        }),
      resourceArn: z
        .string()
        .regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
        .meta({ description: 'The ARN of the resource to scan.' }),
      resourceOwnerAccount: z
        .string()
        .meta({
          description:
            'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
