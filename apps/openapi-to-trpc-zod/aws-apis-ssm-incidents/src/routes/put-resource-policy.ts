import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PutResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const putResourcePolicyRouter = t.router({
  postPutResourcePolicy: t.procedure
    .input(
      z.object({
        policy: z
          .string()
          .min(0)
          .max(4000)
          .meta({ description: 'Details of the resource policy.' }),
        resourceArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
          }),
      }),
    )
    .output(PutResourcePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
