import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PutResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const putResourcePolicyRouter = t.router({
  postPutResourcePolicy: t.procedure
    .input(
      v.object({
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description('Details of the resource policy.'),
        ),
        resourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
          ),
        ),
      }),
    )
    .output(PutResourcePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
