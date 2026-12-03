import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateResourceRouter = t.router({
  postUpdateResource: t.procedure
    .input(
      z.object({
        RoleArn: z
          .string()
          .regex(/arn:aws:iam::[0-9]*:role\/.*/)
          .meta({
            description: 'The new role to use for the given resource registered in Lake Formation.',
          }),
        ResourceArn: z.string().meta({ description: 'The resource ARN.' }),
        WithFederation: z
          .boolean()
          .meta({ description: 'Whether or not the resource is a federated resource.' })
          .exactOptional(),
      }),
    )
    .output(UpdateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
