import { os } from '@orpc/server'
import * as v from 'valibot'
import { PutResourcePolicyResponseSchema } from '../components'

export const postPutResourcePolicy = os
  .route({
    method: 'POST',
    path: '/PutResourcePolicy',
    description:
      'Attaches a resource-based policy to an Entity. Examples of an entity include: <code>AmiProduct</code> and <code>ContainerProduct</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
        ),
      ),
      Policy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(10240),
        ),
        v.description('The policy document to set; formatted in JSON.'),
      ),
    }),
  )
  .output(PutResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
