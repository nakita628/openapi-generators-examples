import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupResourcesOutputSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const groupResourcesRouter = t.router({
  postGroupResources: t.procedure
    .input(
      z.object({
        Group: z
          .string()
          .regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          )
          .min(1)
          .max(1600)
          .meta({ description: 'The name or the ARN of the resource group to add resources to.' }),
        ResourceArns: z
          .array(ResourceArnSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The list of ARNs of the resources to be added to the group. ' }),
      }),
    )
    .output(GroupResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
