import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCreateGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateGroup',
    description:
      '<p>Creates a new group.</p> <p> For information about the number of groups you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Path: v.optional(
        v.pipe(
          v.string(),
          v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      ),
      GroupName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      Action: v.literal('CreateGroup'),
      Version: v.literal('2010-05-08'),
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
  .input(v.object({ Action: v.literal('CreateGroup'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
