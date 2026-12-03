import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ComponentConfigurationSchema,
  ContainerRepositoryServiceSchema,
  CreateContainerRecipeResponseSchema,
  InstanceBlockDeviceMappingsSchema,
  NonEmptyStringSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const CreateContainerRecipeRouter = t.router({
  putCreateContainerRecipe: t.procedure
    .input(
      v.object({
        containerType: v.pipe(
          v.literal('DOCKER'),
          v.description('The type of container to create.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
          v.description('The name of the container recipe.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The description of the container recipe.'),
          ),
        ),
        semanticVersion: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
          v.description(
            '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
          ),
        ),
        components: v.pipe(
          v.pipe(v.array(ComponentConfigurationSchema), v.minLength(1)),
          v.description(
            'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
          ),
        ),
        instanceConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                image: v.intersect([
                  NonEmptyStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
                    ),
                  ),
                ]),
                blockDeviceMappings: v.intersect([
                  InstanceBlockDeviceMappingsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Defines the block devices to attach for building an instance from this Image Builder AMI.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
            ),
          ),
        ),
        dockerfileTemplateData: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\x00]+/), v.minCodePoints(1), v.maxCodePoints(16000)),
            v.description(
              'The Dockerfile template used to build your image as an inline data blob.',
            ),
          ),
        ),
        dockerfileTemplateUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
            ),
          ),
        ),
        platformOverride: v.optional(
          v.pipe(
            v.picklist(['Windows', 'Linux']),
            v.description(
              'Specifies the operating system platform when you use a custom base image.',
            ),
          ),
        ),
        imageOsVersionOverride: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('Specifies the operating system version for the base image.'),
          ),
        ),
        parentImage: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The base image for the container recipe.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Tags that are attached to the container recipe.'),
          ),
        ),
        workingDirectory: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The working directory for use during build and test workflows.'),
          ),
        ),
        targetRepository: v.pipe(
          v.partial(
            v.object({
              service: v.intersect([
                ContainerRepositoryServiceSchema,
                v.pipe(
                  v.any(),
                  v.description('Specifies the service in which this image was registered.'),
                ),
              ]),
              repositoryName: v.intersect([
                NonEmptyStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The container repository where the output container image is stored.'),
        ),
        kmsKeyId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('Identifies which KMS key is used to encrypt the container image.'),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The client token used to make this request idempotent.'),
        ),
      }),
    )
    .output(CreateContainerRecipeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
