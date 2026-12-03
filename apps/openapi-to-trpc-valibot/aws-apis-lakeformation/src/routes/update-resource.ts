import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UpdateResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateResourceRouter = t.router({
  postUpdateResource: t.procedure
    .input(
      v.object({
        RoleArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
          v.description('The new role to use for the given resource registered in Lake Formation.'),
        ),
        ResourceArn: v.pipe(v.string(), v.description('The resource ARN.')),
        WithFederation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not the resource is a federated resource.'),
          ),
        ),
      }),
    )
    .output(UpdateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
