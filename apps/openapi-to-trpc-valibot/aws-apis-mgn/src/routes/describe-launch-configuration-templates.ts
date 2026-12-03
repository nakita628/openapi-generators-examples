import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeLaunchConfigurationTemplatesResponseSchema,
  LaunchConfigurationTemplateIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeLaunchConfigurationTemplatesRouter = t.router({
  postDescribeLaunchConfigurationTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          launchConfigurationTemplateIDs: v.pipe(
            v.pipe(v.array(LaunchConfigurationTemplateIDSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeLaunchConfigurationTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
