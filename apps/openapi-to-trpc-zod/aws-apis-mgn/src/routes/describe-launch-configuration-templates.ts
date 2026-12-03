import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeLaunchConfigurationTemplatesResponseSchema,
  LaunchConfigurationTemplateIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeLaunchConfigurationTemplatesRouter = t.router({
  postDescribeLaunchConfigurationTemplates: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        launchConfigurationTemplateIDs: z
          .array(LaunchConfigurationTemplateIDSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeLaunchConfigurationTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
