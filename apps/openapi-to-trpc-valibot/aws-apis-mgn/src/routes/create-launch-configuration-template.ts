import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  BoundedStringSchema,
  CloudWatchLogGroupNameSchema,
  LaunchConfigurationTemplateSchema,
  PositiveIntegerSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  SsmDocumentsSchema,
  TagValueSchema,
  VolumeTypeSchema,
} from '../components'

const t = initTRPC.create()

export const CreateLaunchConfigurationTemplateRouter = t.router({
  postCreateLaunchConfigurationTemplate: t.procedure
    .input(
      v.partial(
        v.object({
          associatePublicIpAddress: v.pipe(
            v.boolean(),
            v.description('Associate public Ip address.'),
          ),
          bootMode: v.pipe(
            v.picklist(['LEGACY_BIOS', 'UEFI']),
            v.description('Launch configuration template boot mode.'),
          ),
          copyPrivateIp: v.pipe(v.boolean(), v.description('Copy private Ip.')),
          copyTags: v.pipe(v.boolean(), v.description('Copy tags.')),
          enableMapAutoTagging: v.pipe(v.boolean(), v.description('Enable map auto tagging.')),
          largeVolumeConf: v.pipe(
            v.partial(
              v.object({
                iops: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk iops configuration.')),
                ]),
                throughput: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk throughput configuration.')),
                ]),
                volumeType: v.intersect([
                  VolumeTypeSchema,
                  v.pipe(v.any(), v.description('Launch template disk volume type configuration.')),
                ]),
              }),
            ),
            v.description('Launch template disk configuration.'),
          ),
          launchDisposition: v.pipe(
            v.picklist(['STOPPED', 'STARTED']),
            v.description('Launch disposition.'),
          ),
          licensing: v.pipe(
            v.partial(
              v.object({
                osByol: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Configure BYOL OS licensing.')),
                ]),
              }),
            ),
            v.description('Configure Licensing.'),
          ),
          mapAutoTaggingMpeID: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('Launch configuration template map auto tagging MPE ID.'),
          ),
          postLaunchActions: v.pipe(
            v.partial(
              v.object({
                cloudWatchLogGroupName: v.intersect([
                  CloudWatchLogGroupNameSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's CloudWatch log group name."),
                  ),
                ]),
                deployment: v.intersect([
                  PostLaunchActionsDeploymentTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
                    ),
                  ),
                ]),
                s3LogBucket: v.intersect([
                  S3LogBucketNameSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's logs S3 log bucket."),
                  ),
                ]),
                s3OutputKeyPrefix: v.intersect([
                  BoundedStringSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's logs S3 output key prefix."),
                  ),
                ]),
                ssmDocuments: v.intersect([
                  SsmDocumentsSchema,
                  v.pipe(v.any(), v.description('AWS Systems Manager Documents.')),
                ]),
              }),
            ),
            v.description('Post Launch Actions to executed on the Test or Cutover instance.'),
          ),
          smallVolumeConf: v.pipe(
            v.partial(
              v.object({
                iops: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk iops configuration.')),
                ]),
                throughput: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk throughput configuration.')),
                ]),
                volumeType: v.intersect([
                  VolumeTypeSchema,
                  v.pipe(v.any(), v.description('Launch template disk volume type configuration.')),
                ]),
              }),
            ),
            v.description('Launch template disk configuration.'),
          ),
          smallVolumeMaxSize: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Small volume maximum size.'),
          ),
          tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Request to associate tags during creation of a Launch Configuration Template.',
            ),
          ),
          targetInstanceTypeRightSizingMethod: v.pipe(
            v.picklist(['NONE', 'BASIC']),
            v.description('Target instance type right-sizing method.'),
          ),
        }),
      ),
    )
    .output(LaunchConfigurationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
