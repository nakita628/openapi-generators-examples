import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionSetTypeDefaultVersion = os
  .route({
    method: 'GET',
    path: '/#Action=SetTypeDefaultVersion',
    description:
      'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Arn: v.optional(
        v.pipe(
          v.string(),
          v.regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/),
          v.maxCodePoints(1024),
        ),
      ),
      Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
      TypeName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
          v.minCodePoints(10),
          v.maxCodePoints(204),
        ),
      ),
      VersionId: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      Action: v.literal('SetTypeDefaultVersion'),
      Version: v.literal('2010-05-15'),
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
  .input(v.object({ Action: v.literal('SetTypeDefaultVersion'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
