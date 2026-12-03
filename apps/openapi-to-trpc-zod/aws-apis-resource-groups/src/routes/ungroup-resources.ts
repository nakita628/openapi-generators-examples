import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceArnSchema, UngroupResourcesOutputSchema } from '../components'

const t = initTRPC.create()

export const ungroupResourcesRouter = t.router({
  postUngroupResources: t.procedure
    .input(
      z.object({
        Group: z
          .string()
          .regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          )
          .min(1)
          .max(1600)
          .meta({
            description:
              'The name or the ARN of the resource group from which to remove the resources.',
          }),
        ResourceArns: z
          .array(ResourceArnSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The ARNs of the resources to be removed from the group.' }),
      }),
    )
    .output(UngroupResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
