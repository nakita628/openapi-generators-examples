import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupResourcesOutputSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const groupResourcesRouter = t.router({
  postGroupResources: t.procedure
    .input(
      v.object({
        Group: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
          v.description('The name or the ARN of the resource group to add resources to.'),
        ),
        ResourceArns: v.pipe(
          v.pipe(v.array(ResourceArnSchema), v.minLength(1), v.maxLength(10)),
          v.description('The list of ARNs of the resources to be added to the group. '),
        ),
      }),
    )
    .output(GroupResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
