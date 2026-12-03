import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ResourceArn: type('string')
        .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
        ),
      Policy: type('string')
        .and(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe('The policy document to set; formatted in JSON.'),
    }),
  )
  .output(PutResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
