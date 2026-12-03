import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateGroup',
    description:
      '<p>Creates a new group.</p> <p> For information about the number of groups you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Path: z
        .string()
        .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .min(1)
        .max(512)
        .exactOptional(),
      GroupName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      Action: z.literal('CreateGroup'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CreateGroup',
    description:
      '<p>Creates a new group.</p> <p> For information about the number of groups you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateGroup'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
