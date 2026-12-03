import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteResourcePolicyRouter = t.router({
  postDeleteResourcePolicy: t.procedure
    .input(
      v.object({
        policyId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description("The ID of the resource policy you're deleting."),
        ),
        resourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
          ),
        ),
      }),
    )
    .output(DeleteResourcePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
