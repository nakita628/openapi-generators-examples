import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetEffectivePoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const effectivePoliciesRouter = t.router({
  postEffectivePolicies: t.procedure
    .input(
      v.partial(
        v.object({
          thingName: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9:_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          principal: v.pipe(
            v.string(),
            v.description(
              'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
            ),
          ),
          cognitoIdentityPoolId: v.pipe(v.string(), v.description('The Cognito identity pool ID.')),
        }),
      ),
    )
    .output(GetEffectivePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
