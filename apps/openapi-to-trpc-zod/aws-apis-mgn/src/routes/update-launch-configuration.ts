import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  BoundedStringSchema,
  CloudWatchLogGroupNameSchema,
  LaunchConfigurationSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  SsmDocumentsSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateLaunchConfigurationRouter = t.router({
  postUpdateLaunchConfiguration: t.procedure
    .input(
      z.object({
        bootMode: z
          .enum(['LEGACY_BIOS', 'UEFI'])
          .meta({ description: 'Update Launch configuration boot mode request.' })
          .exactOptional(),
        copyPrivateIp: z
          .boolean()
          .meta({ description: 'Update Launch configuration copy Private IP request.' })
          .exactOptional(),
        copyTags: z
          .boolean()
          .meta({ description: 'Update Launch configuration copy Tags request.' })
          .exactOptional(),
        enableMapAutoTagging: z
          .boolean()
          .meta({ description: 'Enable map auto tagging.' })
          .exactOptional(),
        launchDisposition: z
          .enum(['STOPPED', 'STARTED'])
          .meta({ description: 'Update Launch configuration launch disposition request.' })
          .exactOptional(),
        licensing: z
          .object({
            osByol: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Configure BYOL OS licensing.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configure Licensing.' })
          .exactOptional(),
        mapAutoTaggingMpeID: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'Launch configuration map auto tagging MPE ID.' })
          .exactOptional(),
        name: z
          .string()
          .min(0)
          .max(128)
          .meta({ description: 'Update Launch configuration name request.' })
          .exactOptional(),
        postLaunchActions: z
          .object({
            cloudWatchLogGroupName: z
              .intersection(
                CloudWatchLogGroupNameSchema,
                z
                  .any()
                  .meta({
                    description: "AWS Systems Manager Command's CloudWatch log group name.",
                  }),
              )
              .exactOptional(),
            deployment: z
              .intersection(
                PostLaunchActionsDeploymentTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
                  }),
              )
              .exactOptional(),
            s3LogBucket: z
              .intersection(
                S3LogBucketNameSchema,
                z.any().meta({ description: "AWS Systems Manager Command's logs S3 log bucket." }),
              )
              .exactOptional(),
            s3OutputKeyPrefix: z
              .intersection(
                BoundedStringSchema,
                z
                  .any()
                  .meta({
                    description: "AWS Systems Manager Command's logs S3 output key prefix.",
                  }),
              )
              .exactOptional(),
            ssmDocuments: z
              .intersection(
                SsmDocumentsSchema,
                z.any().meta({ description: 'AWS Systems Manager Documents.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Post Launch Actions to executed on the Test or Cutover instance.' })
          .exactOptional(),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Update Launch configuration by Source Server ID request.' }),
        targetInstanceTypeRightSizingMethod: z
          .enum(['NONE', 'BASIC'])
          .meta({
            description: 'Update Launch configuration Target instance right sizing request.',
          })
          .exactOptional(),
      }),
    )
    .output(LaunchConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
