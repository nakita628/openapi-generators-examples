import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthInfoSchema, PolicyNameSchema, TestAuthorizationResponseSchema } from '../components'

const t = initTRPC.create()

export const testAuthorizationRouter = t.router({
  postTestAuthorization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(Schema.String),
          principal: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
            }),
          ),
          cognitoIdentityPoolId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Cognito identity pool ID.' }),
          ),
          authInfos: Schema.Array(AuthInfoSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({
              description:
                'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
            }),
          policyNamesToAdd: Schema.optionalKey(
            Schema.Array(PolicyNameSchema).annotate({
              description:
                'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
            }),
          ),
          policyNamesToSkip: Schema.optionalKey(
            Schema.Array(PolicyNameSchema).annotate({
              description:
                'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestAuthorizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
