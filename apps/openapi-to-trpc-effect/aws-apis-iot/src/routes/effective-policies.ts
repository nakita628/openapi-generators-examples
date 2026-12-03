import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEffectivePoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const effectivePoliciesRouter = t.router({
  postEffectivePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          principal: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
            }),
          ),
          cognitoIdentityPoolId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Cognito identity pool ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEffectivePoliciesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
