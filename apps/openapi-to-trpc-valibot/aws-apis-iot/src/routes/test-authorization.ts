import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AuthInfoSchema, PolicyNameSchema, TestAuthorizationResponseSchema } from '../components'

const t = initTRPC.create()

export const testAuthorizationRouter = t.router({
  postTestAuthorization: t.procedure
    .input(
      v.object({
        clientId: v.optional(v.string()),
        principal: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
            ),
          ),
        ),
        cognitoIdentityPoolId: v.optional(
          v.pipe(v.string(), v.description('The Cognito identity pool ID.')),
        ),
        authInfos: v.pipe(
          v.pipe(v.array(AuthInfoSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
          ),
        ),
        policyNamesToAdd: v.optional(
          v.pipe(
            v.array(PolicyNameSchema),
            v.description(
              'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
            ),
          ),
        ),
        policyNamesToSkip: v.optional(
          v.pipe(
            v.array(PolicyNameSchema),
            v.description(
              'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
            ),
          ),
        ),
      }),
    )
    .output(TestAuthorizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
