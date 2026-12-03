import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateImageResponseSchema,
  EcrConfigurationSchema,
  ImageTestsTimeoutMinutesSchema,
  NullableBooleanSchema,
  TagValueSchema,
} from '../components'

export const putCreateImage = os
  .route({
    method: 'PUT',
    path: '/CreateImage',
    description:
      'Creates a new image. This request will create a new image along with all of the configured output resources defined in the distribution configuration. You must specify exactly one recipe for your image, using either a ContainerRecipeArn or an ImageRecipeArn.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      imageRecipeArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
        })
        .exactOptional(),
      containerRecipeArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
        })
        .exactOptional(),
      distributionConfigurationArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        )
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
        })
        .exactOptional(),
      infrastructureConfigurationArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        )
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
        }),
      imageTestsConfiguration: z
        .object({
          imageTestsEnabled: z
            .intersection(
              NullableBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
                }),
            )
            .exactOptional(),
          timeoutMinutes: z
            .intersection(
              ImageTestsTimeoutMinutesSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
        })
        .exactOptional(),
      enhancedImageMetadataEnabled: z
        .boolean()
        .meta({
          description:
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The tags of the image.' })
        .exactOptional(),
      clientToken: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The idempotency token used to make this request idempotent.' }),
      imageScanningConfiguration: z
        .object({
          imageScanningEnabled: z
            .intersection(
              NullableBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
                }),
            )
            .exactOptional(),
          ecrConfiguration: z
            .intersection(
              EcrConfigurationSchema,
              z
                .any()
                .meta({ description: 'Contains Amazon ECR settings for vulnerability scans.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains settings for Image Builder image resource and container image scans.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
