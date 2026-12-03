import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'imageRecipeArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
        ),
      'containerRecipeArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
        ),
      'distributionConfigurationArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
        ),
      infrastructureConfigurationArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
        ),
      'imageTestsConfiguration?': type({
        'imageTestsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
          ),
        ),
        'timeoutMinutes?': type(ImageTestsTimeoutMinutesSchema).and(
          type('unknown').describe(
            '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
          ),
        ),
      }).describe(
        'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
      ),
      'enhancedImageMetadataEnabled?': type('boolean').describe(
        'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe('The tags of the image.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token used to make this request idempotent.'),
      'imageScanningConfiguration?': type({
        'imageScanningEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
          ),
        ),
        'ecrConfiguration?': type(EcrConfigurationSchema).and(
          type('unknown').describe('Contains Amazon ECR settings for vulnerability scans.'),
        ),
      }).describe('Contains settings for Image Builder image resource and container image scans.'),
    }),
  )
  .output(CreateImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
