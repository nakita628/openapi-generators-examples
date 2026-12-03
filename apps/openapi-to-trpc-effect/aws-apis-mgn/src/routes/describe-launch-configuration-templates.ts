import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLaunchConfigurationTemplatesResponseSchema,
  LaunchConfigurationTemplateIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeLaunchConfigurationTemplatesRouter = t.router({
  postDescribeLaunchConfigurationTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          launchConfigurationTemplateIDs: Schema.optionalKey(
            Schema.Array(LaunchConfigurationTemplateIDSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({
                description:
                  'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeLaunchConfigurationTemplatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
