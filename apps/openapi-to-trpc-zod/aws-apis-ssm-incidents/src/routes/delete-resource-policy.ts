import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteResourcePolicyRouter = t.router({
  postDeleteResourcePolicy: t.procedure
    .input(
      z.object({
        policyId: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: "The ID of the resource policy you're deleting." }),
        resourceArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
          }),
      }),
    )
    .output(DeleteResourcePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
