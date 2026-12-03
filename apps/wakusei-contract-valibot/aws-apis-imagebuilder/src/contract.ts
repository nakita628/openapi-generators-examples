import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CancelImageCreationResponseSchema,
  ComponentConfigurationSchema,
  ContainerRepositoryServiceSchema,
  CreateComponentResponseSchema,
  CreateContainerRecipeResponseSchema,
  CreateDistributionConfigurationResponseSchema,
  CreateImagePipelineResponseSchema,
  CreateImageRecipeResponseSchema,
  CreateImageResponseSchema,
  CreateInfrastructureConfigurationResponseSchema,
  DeleteComponentResponseSchema,
  DeleteContainerRecipeResponseSchema,
  DeleteDistributionConfigurationResponseSchema,
  DeleteImagePipelineResponseSchema,
  DeleteImageRecipeResponseSchema,
  DeleteImageResponseSchema,
  DeleteInfrastructureConfigurationResponseSchema,
  DistributionSchema,
  EcrConfigurationSchema,
  FilterNameSchema,
  FilterSchema,
  FilterValuesSchema,
  GetComponentPolicyResponseSchema,
  GetComponentResponseSchema,
  GetContainerRecipePolicyResponseSchema,
  GetContainerRecipeResponseSchema,
  GetDistributionConfigurationResponseSchema,
  GetImagePipelineResponseSchema,
  GetImagePolicyResponseSchema,
  GetImageRecipePolicyResponseSchema,
  GetImageRecipeResponseSchema,
  GetImageResponseSchema,
  GetInfrastructureConfigurationResponseSchema,
  GetWorkflowExecutionResponseSchema,
  GetWorkflowStepExecutionResponseSchema,
  HttpPutResponseHopLimitSchema,
  HttpTokensSchema,
  ImageScanFindingsFilterSchema,
  ImageTestsTimeoutMinutesSchema,
  ImportComponentResponseSchema,
  ImportVmImageResponseSchema,
  InstanceBlockDeviceMappingSchema,
  InstanceBlockDeviceMappingsSchema,
  InstanceTypeSchema,
  ListComponentBuildVersionsResponseSchema,
  ListComponentsResponseSchema,
  ListContainerRecipesResponseSchema,
  ListDistributionConfigurationsResponseSchema,
  ListImageBuildVersionsResponseSchema,
  ListImagePackagesResponseSchema,
  ListImagePipelineImagesResponseSchema,
  ListImagePipelinesResponseSchema,
  ListImageRecipesResponseSchema,
  ListImageScanFindingAggregationsResponseSchema,
  ListImageScanFindingsResponseSchema,
  ListImagesResponseSchema,
  ListInfrastructureConfigurationsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListWorkflowExecutionsResponseSchema,
  ListWorkflowStepExecutionsResponseSchema,
  NonEmptyStringSchema,
  NullableBooleanSchema,
  OsVersionSchema,
  PipelineExecutionStartConditionSchema,
  PutComponentPolicyResponseSchema,
  PutContainerRecipePolicyResponseSchema,
  PutImagePolicyResponseSchema,
  PutImageRecipePolicyResponseSchema,
  S3LogsSchema,
  StartImagePipelineExecutionResponseSchema,
  SystemsManagerAgentSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TimezoneSchema,
  UntagResourceResponseSchema,
  UpdateDistributionConfigurationResponseSchema,
  UpdateImagePipelineResponseSchema,
  UpdateInfrastructureConfigurationResponseSchema,
  UserDataOverrideSchema,
} from './components'

export const contract = {
  putCancelImageCreation: oc
    .route({
      method: 'PUT',
      path: '/CancelImageCreation',
      description:
        'CancelImageCreation cancels the creation of Image. This operation can only be used on images in a non-terminal state.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageBuildVersionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description(
            'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
          ),
        ),
      }),
    )
    .output(CancelImageCreationResponseSchema),
  putCreateComponent: oc
    .route({
      method: 'PUT',
      path: '/CreateComponent',
      description:
        '<p>Creates a new component that can be used to build, validate, test, and assess your image. The component is based on a YAML document that you specify using exactly one of the following methods:</p> <ul> <li> <p>Inline, using the <code>data</code> property in the request body.</p> </li> <li> <p>A URL that points to a YAML document file stored in Amazon S3, using the <code>uri</code> property in the request body.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
          v.description('The name of the component.'),
        ),
        semanticVersion: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
          v.description(
            '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('Describes the contents of the component.'),
          ),
        ),
        changeDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The change description of the component. Describes what change has been made in this version, or what makes this version different from other versions of this component.',
            ),
          ),
        ),
        platform: v.pipe(
          v.picklist(['Windows', 'Linux']),
          v.description('The operating system platform of the component.'),
        ),
        supportedOsVersions: v.optional(
          v.pipe(
            v.pipe(v.array(OsVersionSchema), v.minLength(1), v.maxLength(25)),
            v.description(
              'The operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\x00]+/), v.minCodePoints(1), v.maxCodePoints(16000)),
            v.description(
              'Component <code>data</code> contains inline YAML document content for the component. Alternatively, you can specify the <code>uri</code> of a YAML document file stored in Amazon S3. However, you cannot specify both properties.',
            ),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The <code>uri</code> of a YAML component document file. This must be an S3 URL (<code>s3://bucket/key</code>), and the requester must have permission to access the S3 bucket it points to. If you use Amazon S3, you can specify component content up to your service quota.</p> <p>Alternatively, you can specify the YAML document inline, using the component <code>data</code> property. You cannot specify both properties.</p>',
            ),
          ),
        ),
        kmsKeyId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The ID of the KMS key that is used to encrypt this component.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags that apply to the component.'),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token of the component.'),
        ),
      }),
    )
    .output(CreateComponentResponseSchema),
  putCreateContainerRecipe: oc
    .route({
      method: 'PUT',
      path: '/CreateContainerRecipe',
      description:
        'Creates a new container recipe. Container recipes define how images are configured, tested, and assessed.',
      successDescription: 'Success',
    })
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
    .output(CreateContainerRecipeResponseSchema),
  putCreateDistributionConfiguration: oc
    .route({
      method: 'PUT',
      path: '/CreateDistributionConfiguration',
      description:
        'Creates a new distribution configuration. Distribution configurations define and configure the outputs of your pipeline.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
          v.description('The name of the distribution configuration.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The description of the distribution configuration.'),
          ),
        ),
        distributions: v.pipe(
          v.array(DistributionSchema),
          v.description('The distributions of the distribution configuration.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags of the distribution configuration.'),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token of the distribution configuration.'),
        ),
      }),
    )
    .output(CreateDistributionConfigurationResponseSchema),
  putCreateImage: oc
    .route({
      method: 'PUT',
      path: '/CreateImage',
      description:
        'Creates a new image. This request will create a new image along with all of the configured output resources defined in the distribution configuration. You must specify exactly one recipe for your image, using either a ContainerRecipeArn or an ImageRecipeArn.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageRecipeArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
              ),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
            ),
          ),
        ),
        containerRecipeArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
              ),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
            ),
          ),
        ),
        distributionConfigurationArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
              ),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
            ),
          ),
        ),
        infrastructureConfigurationArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
          ),
        ),
        imageTestsConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                imageTestsEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
                    ),
                  ),
                ]),
                timeoutMinutes: v.intersect([
                  ImageTestsTimeoutMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
            ),
          ),
        ),
        enhancedImageMetadataEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('The tags of the image.')),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token used to make this request idempotent.'),
        ),
        imageScanningConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                imageScanningEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
                    ),
                  ),
                ]),
                ecrConfiguration: v.intersect([
                  EcrConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains Amazon ECR settings for vulnerability scans.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains settings for Image Builder image resource and container image scans.',
            ),
          ),
        ),
      }),
    )
    .output(CreateImageResponseSchema),
  putCreateImagePipeline: oc
    .route({
      method: 'PUT',
      path: '/CreateImagePipeline',
      description:
        'Creates a new image pipeline. Image pipelines enable you to automate the creation and distribution of images.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
          v.description('The name of the image pipeline.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The description of the image pipeline.'),
          ),
        ),
        imageRecipeArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
              ),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
            ),
          ),
        ),
        containerRecipeArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
              ),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
            ),
          ),
        ),
        infrastructureConfigurationArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
          ),
        ),
        distributionConfigurationArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
              ),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
            ),
          ),
        ),
        imageTestsConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                imageTestsEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
                    ),
                  ),
                ]),
                timeoutMinutes: v.intersect([
                  ImageTestsTimeoutMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
            ),
          ),
        ),
        enhancedImageMetadataEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            v.partial(
              v.object({
                scheduleExpression: v.intersect([
                  NonEmptyStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
                    ),
                  ),
                ]),
                timezone: v.intersect([
                  TimezoneSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
                    ),
                  ),
                ]),
                pipelineExecutionStartCondition: v.intersect([
                  PipelineExecutionStartConditionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A schedule configures how often and when a pipeline will automatically create a new image.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['DISABLED', 'ENABLED']),
            v.description('The status of the image pipeline.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags of the image pipeline.'),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token used to make this request idempotent.'),
        ),
        imageScanningConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                imageScanningEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
                    ),
                  ),
                ]),
                ecrConfiguration: v.intersect([
                  EcrConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains Amazon ECR settings for vulnerability scans.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains settings for Image Builder image resource and container image scans.',
            ),
          ),
        ),
      }),
    )
    .output(CreateImagePipelineResponseSchema),
  putCreateImageRecipe: oc
    .route({
      method: 'PUT',
      path: '/CreateImageRecipe',
      description:
        'Creates a new image recipe. Image recipes define how images are configured, tested, and assessed.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
          v.description('The name of the image recipe.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The description of the image recipe.'),
          ),
        ),
        semanticVersion: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
          v.description(
            '<p>The semantic version of the image recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
          ),
        ),
        components: v.pipe(
          v.pipe(v.array(ComponentConfigurationSchema), v.minLength(1)),
          v.description('The components included in the image recipe.'),
        ),
        parentImage: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The base image of the image recipe. The value of the string can be the ARN of the base image or an AMI ID. The format for the ARN follows this example: <code>arn:aws:imagebuilder:us-west-2:aws:image/windows-server-2016-english-full-base-x86/x.x.x</code>. You can provide the specific version that you want to use, or you can use a wildcard in all of the fields. If you enter an AMI ID for the string value, you must have access to the AMI, and the AMI must be in the same Region in which you are using Image Builder.',
          ),
        ),
        blockDeviceMappings: v.optional(
          v.pipe(
            v.array(InstanceBlockDeviceMappingSchema),
            v.description('The block device mappings of the image recipe.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags of the image recipe.'),
          ),
        ),
        workingDirectory: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The working directory used during build and test workflows.'),
          ),
        ),
        additionalInstanceConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                systemsManagerAgent: v.intersect([
                  SystemsManagerAgentSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains settings for the Systems Manager agent on your build instance.',
                    ),
                  ),
                ]),
                userDataOverride: v.intersect([
                  UserDataOverrideSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Use this property to provide commands or a command script to run when you launch your build instance.</p> <p>The userDataOverride property replaces any commands that Image Builder might have added to ensure that Systems Manager is installed on your Linux build instance. If you override the user data, make sure that you add commands to install Systems Manager, if it is not pre-installed on your base image.</p> <note> <p>The user data is always base 64 encoded. For example, the following commands are encoded as <code>IyEvYmluL2Jhc2gKbWtkaXIgLXAgL3Zhci9iYi8KdG91Y2ggL3Zhci$</code>:</p> <p> <i>#!/bin/bash</i> </p> <p>mkdir -p /var/bb/</p> <p>touch /var</p> </note>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
            ),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token used to make this request idempotent.'),
        ),
      }),
    )
    .output(CreateImageRecipeResponseSchema),
  putCreateInfrastructureConfiguration: oc
    .route({
      method: 'PUT',
      path: '/CreateInfrastructureConfiguration',
      description:
        'Creates a new infrastructure configuration. An infrastructure configuration defines the environment in which your image will be built and tested.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
          v.description('The name of the infrastructure configuration.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The description of the infrastructure configuration.'),
          ),
        ),
        instanceTypes: v.optional(
          v.pipe(
            v.array(InstanceTypeSchema),
            v.description(
              'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
            ),
          ),
        ),
        instanceProfileName: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w+=,.@-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
          ),
        ),
        securityGroupIds: v.optional(
          v.pipe(
            v.array(NonEmptyStringSchema),
            v.description(
              'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
            ),
          ),
        ),
        subnetId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.partial(
              v.object({
                s3Logs: v.intersect([
                  S3LogsSchema,
                  v.pipe(v.any(), v.description('The Amazon S3 logging configuration.')),
                ]),
              }),
            ),
            v.description('Logging configuration defines where Image Builder uploads your logs.'),
          ),
        ),
        keyPair: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
            ),
          ),
        ),
        terminateInstanceOnFailure: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
            ),
          ),
        ),
        snsTopicArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)),
            v.description(
              '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
            ),
          ),
        ),
        resourceTags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags attached to the resource created by Image Builder.'),
          ),
        ),
        instanceMetadataOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                httpTokens: v.intersect([
                  HttpTokensSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
                    ),
                  ),
                ]),
                httpPutResponseHopLimit: v.intersect([
                  HttpPutResponseHopLimitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags of the infrastructure configuration.'),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token used to make this request idempotent.'),
        ),
      }),
    )
    .output(CreateInfrastructureConfigurationResponseSchema),
  deleteDeleteComponentComponentBuildVersionArn: oc
    .route({
      method: 'DELETE',
      path: '/DeleteComponent#componentBuildVersionArn',
      description: 'Deletes a component build version.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        componentBuildVersionArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
        ),
      }),
    )
    .output(DeleteComponentResponseSchema),
  deleteDeleteContainerRecipeContainerRecipeArn: oc
    .route({
      method: 'DELETE',
      path: '/DeleteContainerRecipe#containerRecipeArn',
      description: 'Deletes a container recipe.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        containerRecipeArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
      }),
    )
    .output(DeleteContainerRecipeResponseSchema),
  deleteDeleteDistributionConfigurationDistributionConfigurationArn: oc
    .route({
      method: 'DELETE',
      path: '/DeleteDistributionConfiguration#distributionConfigurationArn',
      description: 'Deletes a distribution configuration.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        distributionConfigurationArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
          ),
        ),
      }),
    )
    .output(DeleteDistributionConfigurationResponseSchema),
  deleteDeleteImageImageBuildVersionArn: oc
    .route({
      method: 'DELETE',
      path: '/DeleteImage#imageBuildVersionArn',
      description:
        '<p>Deletes an Image Builder image resource. This does not delete any EC2 AMIs or ECR container images that are created during the image build process. You must clean those up separately, using the appropriate Amazon EC2 or Amazon ECR console actions, or API or CLI commands.</p> <ul> <li> <p>To deregister an EC2 Linux AMI, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/deregister-ami.html">Deregister your Linux AMI</a> in the <i> <i>Amazon EC2 User Guide</i> </i>.</p> </li> <li> <p>To deregister an EC2 Windows AMI, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/deregister-ami.html">Deregister your Windows AMI</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i>.</p> </li> <li> <p>To delete a container image from Amazon ECR, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/delete_image.html">Deleting an image</a> in the <i>Amazon ECR User Guide</i>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageBuildVersionArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
        ),
      }),
    )
    .output(DeleteImageResponseSchema),
  deleteDeleteImagePipelineImagePipelineArn: oc
    .route({
      method: 'DELETE',
      path: '/DeleteImagePipeline#imagePipelineArn',
      description: 'Deletes an image pipeline.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imagePipelineArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
          ),
        ),
      }),
    )
    .output(DeleteImagePipelineResponseSchema),
  deleteDeleteImageRecipeImageRecipeArn: oc
    .route({
      method: 'DELETE',
      path: '/DeleteImageRecipe#imageRecipeArn',
      description: 'Deletes an image recipe.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageRecipeArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
      }),
    )
    .output(DeleteImageRecipeResponseSchema),
  deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArn: oc
    .route({
      method: 'DELETE',
      path: '/DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
      description: 'Deletes an infrastructure configuration.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        infrastructureConfigurationArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
          ),
        ),
      }),
    )
    .output(DeleteInfrastructureConfigurationResponseSchema),
  getGetComponentComponentBuildVersionArn: oc
    .route({
      method: 'GET',
      path: '/GetComponent#componentBuildVersionArn',
      description: 'Gets a component object.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        componentBuildVersionArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
          ),
        ),
      }),
    )
    .output(GetComponentResponseSchema),
  getGetComponentPolicyComponentArn: oc
    .route({
      method: 'GET',
      path: '/GetComponentPolicy#componentArn',
      description: 'Gets a component policy.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        componentArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
        ),
      }),
    )
    .output(GetComponentPolicyResponseSchema),
  getGetContainerRecipeContainerRecipeArn: oc
    .route({
      method: 'GET',
      path: '/GetContainerRecipe#containerRecipeArn',
      description: 'Retrieves a container recipe.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        containerRecipeArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
      }),
    )
    .output(GetContainerRecipeResponseSchema),
  getGetContainerRecipePolicyContainerRecipeArn: oc
    .route({
      method: 'GET',
      path: '/GetContainerRecipePolicy#containerRecipeArn',
      description: 'Retrieves the policy for a container recipe.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        containerRecipeArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
      }),
    )
    .output(GetContainerRecipePolicyResponseSchema),
  getGetDistributionConfigurationDistributionConfigurationArn: oc
    .route({
      method: 'GET',
      path: '/GetDistributionConfiguration#distributionConfigurationArn',
      description: 'Gets a distribution configuration.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        distributionConfigurationArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
          ),
        ),
      }),
    )
    .output(GetDistributionConfigurationResponseSchema),
  getGetImageImageBuildVersionArn: oc
    .route({
      method: 'GET',
      path: '/GetImage#imageBuildVersionArn',
      description: 'Gets an image.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageBuildVersionArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
          ),
        ),
      }),
    )
    .output(GetImageResponseSchema),
  getGetImagePipelineImagePipelineArn: oc
    .route({
      method: 'GET',
      path: '/GetImagePipeline#imagePipelineArn',
      description: 'Gets an image pipeline.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imagePipelineArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
          ),
        ),
      }),
    )
    .output(GetImagePipelineResponseSchema),
  getGetImagePolicyImageArn: oc
    .route({
      method: 'GET',
      path: '/GetImagePolicy#imageArn',
      description: 'Gets an image policy.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
        ),
      }),
    )
    .output(GetImagePolicyResponseSchema),
  getGetImageRecipeImageRecipeArn: oc
    .route({
      method: 'GET',
      path: '/GetImageRecipe#imageRecipeArn',
      description: 'Gets an image recipe.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageRecipeArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
      }),
    )
    .output(GetImageRecipeResponseSchema),
  getGetImageRecipePolicyImageRecipeArn: oc
    .route({
      method: 'GET',
      path: '/GetImageRecipePolicy#imageRecipeArn',
      description: 'Gets an image recipe policy.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageRecipeArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
      }),
    )
    .output(GetImageRecipePolicyResponseSchema),
  getGetInfrastructureConfigurationInfrastructureConfigurationArn: oc
    .route({
      method: 'GET',
      path: '/GetInfrastructureConfiguration#infrastructureConfigurationArn',
      description: 'Gets an infrastructure configuration.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        infrastructureConfigurationArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
          ),
        ),
      }),
    )
    .output(GetInfrastructureConfigurationResponseSchema),
  getGetWorkflowExecutionWorkflowExecutionId: oc
    .route({
      method: 'GET',
      path: '/GetWorkflowExecution#workflowExecutionId',
      description:
        'Get the runtime information that was logged for a specific runtime instance of the workflow.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        workflowExecutionId: v.pipe(
          v.string(),
          v.regex(
            /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
          ),
        ),
      }),
    )
    .output(GetWorkflowExecutionResponseSchema),
  getGetWorkflowStepExecutionStepExecutionId: oc
    .route({
      method: 'GET',
      path: '/GetWorkflowStepExecution#stepExecutionId',
      description:
        'Get the runtime information that was logged for a specific runtime instance of the workflow step.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        stepExecutionId: v.pipe(
          v.string(),
          v.regex(
            /^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
          ),
        ),
      }),
    )
    .output(GetWorkflowStepExecutionResponseSchema),
  putImportComponent: oc
    .route({
      method: 'PUT',
      path: '/ImportComponent',
      description: 'Imports a component and transforms its data into a component document.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
          v.description('The name of the component.'),
        ),
        semanticVersion: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
          v.description(
            '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The description of the component. Describes the contents of the component.',
            ),
          ),
        ),
        changeDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['BUILD', 'TEST']),
          v.description(
            'The type of the component denotes whether the component is used to build the image, or only to test it.',
          ),
        ),
        format: v.pipe(
          v.literal('SHELL'),
          v.description('The format of the resource that you want to import as a component.'),
        ),
        platform: v.pipe(
          v.picklist(['Windows', 'Linux']),
          v.description('The platform of the component.'),
        ),
        data: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
            ),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
            ),
          ),
        ),
        kmsKeyId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The ID of the KMS key that should be used to encrypt this component.'),
          ),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('The tags of the component.')),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token of the component.'),
        ),
      }),
    )
    .output(ImportComponentResponseSchema),
  putImportVmImage: oc
    .route({
      method: 'PUT',
      path: '/ImportVmImage',
      description:
        '<p>When you export your virtual machine (VM) from its virtualization environment, that process creates a set of one or more disk container files that act as snapshots of your VM’s environment, settings, and data. The Amazon EC2 API <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportImage.html">ImportImage</a> action uses those files to import your VM and create an AMI. To import using the CLI command, see <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/import-image.html">import-image</a> </p> <p>You can reference the task ID from the VM import to pull in the AMI that the import created as the base image for your Image Builder recipe.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The name of the base image that is created by the import process.'),
        ),
        semanticVersion: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
          v.description(
            '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The description for the base image that is created by the import process.',
            ),
          ),
        ),
        platform: v.pipe(
          v.picklist(['Windows', 'Linux']),
          v.description('The operating system platform for the imported VM.'),
        ),
        osVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The operating system version for the imported VM.'),
          ),
        ),
        vmImportTaskId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Tags that are attached to the import resources.'),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description(
            'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
          ),
        ),
      }),
    )
    .output(ImportVmImageResponseSchema),
  postListComponentBuildVersions: oc
    .route({
      method: 'POST',
      path: '/ListComponentBuildVersions',
      description:
        '<p>Returns the list of component build versions for the specified semantic version.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        componentVersionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
          v.description(
            'The component version Amazon Resource Name (ARN) whose versions you want to list.',
          ),
        ),
      }),
    )
    .output(ListComponentBuildVersionsResponseSchema),
  postListComponents: oc
    .route({
      method: 'POST',
      path: '/ListComponents',
      description:
        '<p>Returns the list of components that can be filtered by name, or by using the listed <code>filters</code> to streamline results. Newly created components can take up to two minutes to appear in the ListComponents API Results.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        owner: v.optional(
          v.pipe(
            v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
            v.description(
              'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
            ),
          ),
        ),
        byName: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Returns the list of components for the specified name.'),
          ),
        ),
      }),
    )
    .output(ListComponentsResponseSchema),
  postListContainerRecipes: oc
    .route({
      method: 'POST',
      path: '/ListContainerRecipes',
      description: 'Returns a list of container recipes.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        owner: v.optional(
          v.pipe(
            v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
            v.description(
              'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(ListContainerRecipesResponseSchema),
  postListDistributionConfigurations: oc
    .route({
      method: 'POST',
      path: '/ListDistributionConfigurations',
      description: 'Returns a list of distribution configurations.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description('You can filter on <code>name</code> to streamline results.'),
          ),
        ),
      }),
    )
    .output(ListDistributionConfigurationsResponseSchema),
  postListImageBuildVersions: oc
    .route({
      method: 'POST',
      path: '/ListImageBuildVersions',
      description: 'Returns a list of image build versions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        imageVersionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(ListImageBuildVersionsResponseSchema),
  postListImagePackages: oc
    .route({
      method: 'POST',
      path: '/ListImagePackages',
      description:
        'List the Packages that are associated with an Image Build Version, as determined by Amazon Web Services Systems Manager Inventory at build time.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        imageBuildVersionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ),
          v.description(
            'Filter results for the ListImagePackages request by the Image Build Version ARN',
          ),
        ),
      }),
    )
    .output(ListImagePackagesResponseSchema),
  postListImagePipelineImages: oc
    .route({
      method: 'POST',
      path: '/ListImagePipelineImages',
      description: 'Returns a list of images created by the specified pipeline.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        imagePipelineArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(ListImagePipelineImagesResponseSchema),
  postListImagePipelines: oc
    .route({
      method: 'POST',
      path: '/ListImagePipelines',
      description: 'Returns a list of image pipelines.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(ListImagePipelinesResponseSchema),
  postListImageRecipes: oc
    .route({
      method: 'POST',
      path: '/ListImageRecipes',
      description: 'Returns a list of image recipes.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        owner: v.optional(
          v.pipe(
            v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
            v.description(
              'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(ListImageRecipesResponseSchema),
  postListImageScanFindingAggregations: oc
    .route({
      method: 'POST',
      path: '/ListImageScanFindingAggregations',
      description:
        "<p>Returns a list of image scan aggregations for your account. You can filter by the type of key that Image Builder uses to group results. For example, if you want to get a list of findings by severity level for one of your pipelines, you might specify your pipeline with the <code>imagePipelineArn</code> filter. If you don't specify a filter, Image Builder returns an aggregation for your account.</p> <p>To streamline results, you can use the following filters in your request:</p> <ul> <li> <p> <code>accountId</code> </p> </li> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        filter: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.intersect([
                  FilterNameSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case-sensitive.'),
                  ),
                ]),
                values: v.intersect([
                  FilterValuesSchema,
                  v.pipe(
                    v.any(),
                    v.description('The filter values. Filter values are case-sensitive.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
            ),
          ),
        ),
      }),
    )
    .output(ListImageScanFindingAggregationsResponseSchema),
  postListImageScanFindings: oc
    .route({
      method: 'POST',
      path: '/ListImageScanFindings',
      description: 'Returns a list of image scan findings for your account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(ImageScanFindingsFilterSchema), v.length(1)),
            v.description(
              "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
            ),
          ),
        ),
      }),
    )
    .output(ListImageScanFindingsResponseSchema),
  postListImages: oc
    .route({
      method: 'POST',
      path: '/ListImages',
      description:
        'Returns the list of images that you have access to. Newly created images can take up to two minutes to appear in the ListImages API Results.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        owner: v.optional(
          v.pipe(
            v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
            v.description(
              'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
            ),
          ),
        ),
        byName: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Requests a list of images with a specific recipe name.'),
          ),
        ),
        includeDeprecated: v.optional(
          v.pipe(v.boolean(), v.description('Includes deprecated images in the response list.')),
        ),
      }),
    )
    .output(ListImagesResponseSchema),
  postListInfrastructureConfigurations: oc
    .route({
      method: 'POST',
      path: '/ListInfrastructureConfigurations',
      description: 'Returns a list of infrastructure configurations.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description('You can filter on <code>name</code> to streamline results.'),
          ),
        ),
      }),
    )
    .output(ListInfrastructureConfigurationsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Returns the list of tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds a tag to a resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
          ),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags to apply to the resource.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postListWorkflowExecutions: oc
    .route({
      method: 'POST',
      path: '/ListWorkflowExecutions',
      description:
        'Returns a list of workflow runtime instance metadata objects for a specific image build version.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        imageBuildVersionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ),
          v.description(
            'List all workflow runtime instances for the specified image build version resource ARN.',
          ),
        ),
      }),
    )
    .output(ListWorkflowExecutionsResponseSchema),
  postListWorkflowStepExecutions: oc
    .route({
      method: 'POST',
      path: '/ListWorkflowStepExecutions',
      description:
        'Shows runtime data for each step in a runtime instance of the workflow that you specify in the request.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        workflowExecutionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
          v.description(
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
          ),
        ),
      }),
    )
    .output(ListWorkflowStepExecutionsResponseSchema),
  putPutComponentPolicy: oc
    .route({
      method: 'PUT',
      path: '/PutComponentPolicy',
      description:
        'Applies a policy to a component. We recommend that you call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_CreateResourceShare.html">CreateResourceShare</a> to share resources. If you call the Image Builder API <code>PutComponentPolicy</code>, you must also call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html">PromoteResourceShareCreatedFromPolicy</a> in order for the resource to be visible to all principals with whom the resource is shared.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        componentArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
          ),
        ),
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
          v.description('The policy to apply.'),
        ),
      }),
    )
    .output(PutComponentPolicyResponseSchema),
  putPutContainerRecipePolicy: oc
    .route({
      method: 'PUT',
      path: '/PutContainerRecipePolicy',
      description:
        'Applies a policy to a container image. We recommend that you call the RAM API CreateResourceShare (https://docs.aws.amazon.com//ram/latest/APIReference/API_CreateResourceShare.html) to share resources. If you call the Image Builder API <code>PutContainerImagePolicy</code>, you must also call the RAM API PromoteResourceShareCreatedFromPolicy (https://docs.aws.amazon.com//ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html) in order for the resource to be visible to all principals with whom the resource is shared.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        containerRecipeArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
          ),
        ),
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
          v.description('The policy to apply to the container recipe.'),
        ),
      }),
    )
    .output(PutContainerRecipePolicyResponseSchema),
  putPutImagePolicy: oc
    .route({
      method: 'PUT',
      path: '/PutImagePolicy',
      description:
        'Applies a policy to an image. We recommend that you call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_CreateResourceShare.html">CreateResourceShare</a> to share resources. If you call the Image Builder API <code>PutImagePolicy</code>, you must also call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html">PromoteResourceShareCreatedFromPolicy</a> in order for the resource to be visible to all principals with whom the resource is shared.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
          ),
        ),
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
          v.description('The policy to apply.'),
        ),
      }),
    )
    .output(PutImagePolicyResponseSchema),
  putPutImageRecipePolicy: oc
    .route({
      method: 'PUT',
      path: '/PutImageRecipePolicy',
      description:
        'Applies a policy to an image recipe. We recommend that you call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_CreateResourceShare.html">CreateResourceShare</a> to share resources. If you call the Image Builder API <code>PutImageRecipePolicy</code>, you must also call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html">PromoteResourceShareCreatedFromPolicy</a> in order for the resource to be visible to all principals with whom the resource is shared.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imageRecipeArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
          ),
        ),
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
          v.description('The policy to apply.'),
        ),
      }),
    )
    .output(PutImageRecipePolicyResponseSchema),
  putStartImagePipelineExecution: oc
    .route({
      method: 'PUT',
      path: '/StartImagePipelineExecution',
      description: 'Manually triggers a pipeline to create an image.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imagePipelineArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token used to make this request idempotent.'),
        ),
      }),
    )
    .output(StartImagePipelineExecutionResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes a tag from a resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
          ),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  putUpdateDistributionConfiguration: oc
    .route({
      method: 'PUT',
      path: '/UpdateDistributionConfiguration',
      description:
        'Updates a new distribution configuration. Distribution configurations define and configure the outputs of your pipeline.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        distributionConfigurationArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The description of the distribution configuration.'),
          ),
        ),
        distributions: v.pipe(
          v.array(DistributionSchema),
          v.description('The distributions of the distribution configuration.'),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token of the distribution configuration.'),
        ),
      }),
    )
    .output(UpdateDistributionConfigurationResponseSchema),
  putUpdateImagePipeline: oc
    .route({
      method: 'PUT',
      path: '/UpdateImagePipeline',
      description:
        '<p>Updates an image pipeline. Image pipelines enable you to automate the creation and distribution of images.</p> <note> <p>UpdateImagePipeline does not support selective updates for the pipeline. You must specify all of the required properties in the update request, not just the properties that have changed.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        imagePipelineArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image pipeline that you want to update.',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The description of the image pipeline.'),
          ),
        ),
        imageRecipeArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
              ),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images updated by this image pipeline.',
            ),
          ),
        ),
        containerRecipeArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
              ),
            ),
            v.description('The Amazon Resource Name (ARN) of the container pipeline to update.'),
          ),
        ),
        infrastructureConfigurationArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the infrastructure configuration that Image Builder uses to build images that this image pipeline has updated.',
          ),
        ),
        distributionConfigurationArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
              ),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the distribution configuration that Image Builder uses to configure and distribute images that this image pipeline has updated.',
            ),
          ),
        ),
        imageTestsConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                imageTestsEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
                    ),
                  ),
                ]),
                timeoutMinutes: v.intersect([
                  ImageTestsTimeoutMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
            ),
          ),
        ),
        enhancedImageMetadataEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            v.partial(
              v.object({
                scheduleExpression: v.intersect([
                  NonEmptyStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
                    ),
                  ),
                ]),
                timezone: v.intersect([
                  TimezoneSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
                    ),
                  ),
                ]),
                pipelineExecutionStartCondition: v.intersect([
                  PipelineExecutionStartConditionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A schedule configures how often and when a pipeline will automatically create a new image.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['DISABLED', 'ENABLED']),
            v.description('The status of the image pipeline.'),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token used to make this request idempotent.'),
        ),
        imageScanningConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                imageScanningEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
                    ),
                  ),
                ]),
                ecrConfiguration: v.intersect([
                  EcrConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains Amazon ECR settings for vulnerability scans.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains settings for Image Builder image resource and container image scans.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateImagePipelineResponseSchema),
  putUpdateInfrastructureConfiguration: oc
    .route({
      method: 'PUT',
      path: '/UpdateInfrastructureConfiguration',
      description:
        'Updates a new infrastructure configuration. An infrastructure configuration defines the environment in which your image will be built and tested.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        infrastructureConfigurationArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the infrastructure configuration that you want to update.',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The description of the infrastructure configuration.'),
          ),
        ),
        instanceTypes: v.optional(
          v.pipe(
            v.array(InstanceTypeSchema),
            v.description(
              'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
            ),
          ),
        ),
        instanceProfileName: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w+=,.@-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
          ),
        ),
        securityGroupIds: v.optional(
          v.pipe(
            v.array(NonEmptyStringSchema),
            v.description(
              'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
            ),
          ),
        ),
        subnetId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The subnet ID to place the instance used to customize your Amazon EC2 AMI in.',
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.partial(
              v.object({
                s3Logs: v.intersect([
                  S3LogsSchema,
                  v.pipe(v.any(), v.description('The Amazon S3 logging configuration.')),
                ]),
              }),
            ),
            v.description('Logging configuration defines where Image Builder uploads your logs.'),
          ),
        ),
        keyPair: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
            ),
          ),
        ),
        terminateInstanceOnFailure: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
            ),
          ),
        ),
        snsTopicArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)),
            v.description(
              '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
            ),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token used to make this request idempotent.'),
        ),
        resourceTags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags attached to the resource created by Image Builder.'),
          ),
        ),
        instanceMetadataOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                httpTokens: v.intersect([
                  HttpTokensSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
                    ),
                  ),
                ]),
                httpPutResponseHopLimit: v.intersect([
                  HttpPutResponseHopLimitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateInfrastructureConfigurationResponseSchema),
}
