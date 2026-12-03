import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AuthInfoSchema, PolicyNameSchema, TestAuthorizationResponseSchema } from '../components'

const t = initTRPC.create()

export const testAuthorizationRouter = t.router({
  postTestAuthorization: t.procedure
    .input(
      z.object({
        clientId: z.string().exactOptional(),
        principal: z
          .string()
          .meta({
            description:
              'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
          })
          .exactOptional(),
        cognitoIdentityPoolId: z
          .string()
          .meta({ description: 'The Cognito identity pool ID.' })
          .exactOptional(),
        authInfos: z
          .array(AuthInfoSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
          }),
        policyNamesToAdd: z
          .array(PolicyNameSchema)
          .meta({
            description:
              'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
          })
          .exactOptional(),
        policyNamesToSkip: z
          .array(PolicyNameSchema)
          .meta({
            description:
              'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
          })
          .exactOptional(),
      }),
    )
    .output(TestAuthorizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
