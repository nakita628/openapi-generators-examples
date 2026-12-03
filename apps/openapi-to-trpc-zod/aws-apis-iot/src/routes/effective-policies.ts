import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetEffectivePoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const effectivePoliciesRouter = t.router({
  postEffectivePolicies: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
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
      }),
    )
    .output(GetEffectivePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
