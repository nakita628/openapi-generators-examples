import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociateClientDeviceWithCoreDeviceEntrySchema,
  AssociateServiceRoleToAccountResponseSchema,
  BatchAssociateClientDeviceWithCoreDeviceResponseSchema,
  BatchDisassociateClientDeviceFromCoreDeviceResponseSchema,
  CancelDeploymentResponseSchema,
  ComponentCandidateSchema,
  ComponentDependencyMapSchema,
  ComponentDeploymentSpecificationSchema,
  ComponentNameStringSchema,
  ComponentPlatformListSchema,
  ComponentVersionStringSchema,
  ConnectivityInfoSchema,
  CreateComponentVersionResponseSchema,
  CreateDeploymentResponseSchema,
  DeploymentComponentUpdatePolicySchema,
  DeploymentConfigurationValidationPolicySchema,
  DeploymentFailureHandlingPolicySchema,
  DescribeComponentResponseSchema,
  DisassociateClientDeviceFromCoreDeviceEntrySchema,
  DisassociateServiceRoleFromAccountResponseSchema,
  GetComponentResponseSchema,
  GetComponentVersionArtifactResponseSchema,
  GetConnectivityInfoResponseSchema,
  GetCoreDeviceResponseSchema,
  GetDeploymentResponseSchema,
  GetServiceRoleForAccountResponseSchema,
  IoTJobAbortConfigSchema,
  IoTJobExecutionsRolloutConfigSchema,
  IoTJobTimeoutConfigSchema,
  LambdaExecutionParametersSchema,
  ListClientDevicesAssociatedWithCoreDeviceResponseSchema,
  ListComponentVersionsResponseSchema,
  ListComponentsResponseSchema,
  ListCoreDevicesResponseSchema,
  ListDeploymentsResponseSchema,
  ListEffectiveDeploymentsResponseSchema,
  ListInstalledComponentsResponseSchema,
  NonEmptyStringSchema,
  PlatformAttributesMapSchema,
  ResolveComponentCandidatesResponseSchema,
  TagValueSchema,
  UpdateConnectivityInfoResponseSchema,
} from '../components'

const t = initTRPC.create()

export const greengrassRouter = t.router({
  getGreengrassServicerole: t.procedure.output(GetServiceRoleForAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGreengrassServicerole: t.procedure
    .input(
      z.object({
        RoleArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
          }),
      }),
    )
    .output(AssociateServiceRoleToAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassServicerole: t.procedure
    .output(DisassociateServiceRoleFromAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevices: t.procedure
    .input(
      z.object({
        coreDeviceThingName: z.string().min(1).max(128),
        entries: z
          .array(AssociateClientDeviceWithCoreDeviceEntrySchema)
          .min(1)
          .max(100)
          .meta({ description: 'The list of client devices to associate.' })
          .exactOptional(),
      }),
    )
    .output(BatchAssociateClientDeviceWithCoreDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevices: t.procedure
    .input(
      z.object({
        coreDeviceThingName: z.string().min(1).max(128),
        entries: z
          .array(DisassociateClientDeviceFromCoreDeviceEntrySchema)
          .min(1)
          .max(100)
          .meta({ description: 'The list of client devices to disassociate.' })
          .exactOptional(),
      }),
    )
    .output(BatchDisassociateClientDeviceFromCoreDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2DeploymentsDeploymentIdCancel: t.procedure
    .input(z.object({ deploymentId: z.string().min(1) }))
    .output(CancelDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2CreateComponentVersion: t.procedure
    .input(
      z.object({
        inlineRecipe: z
          .string()
          .meta({
            description:
              "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
          })
          .exactOptional(),
        lambdaFunction: z
          .object({
            lambdaArn: z
              .intersection(
                NonEmptyStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
                  }),
              )
              .exactOptional(),
            componentName: z
              .intersection(
                ComponentNameStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
                  }),
              )
              .exactOptional(),
            componentVersion: z
              .intersection(
                ComponentVersionStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
                  }),
              )
              .exactOptional(),
            componentPlatforms: z
              .intersection(
                ComponentPlatformListSchema,
                z.any().meta({ description: 'The platforms that the component version supports.' }),
              )
              .exactOptional(),
            componentDependencies: z
              .intersection(
                ComponentDependencyMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The component versions on which this Lambda function component depends.',
                  }),
              )
              .exactOptional(),
            componentLambdaParameters: z
              .intersection(
                LambdaExecutionParametersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information about an Lambda function to import to create a component.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateComponentVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2Deployments: t.procedure
    .input(
      z.object({
        targetArn: z
          .string()
          .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)
          .exactOptional(),
        historyFilter: z.enum(['ALL', 'LATEST_ONLY']).exactOptional(),
        parentTargetArn: z
          .string()
          .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2Deployments: t.procedure
    .input(
      z.object({
        targetArn: z
          .string()
          .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
          }),
        deploymentName: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The name of the deployment.' })
          .exactOptional(),
        components: z
          .record(z.string(), ComponentDeploymentSpecificationSchema)
          .meta({
            description:
              "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
          })
          .exactOptional(),
        iotJobConfiguration: z
          .object({
            jobExecutionsRolloutConfig: z
              .intersection(
                IoTJobExecutionsRolloutConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
                  }),
              )
              .exactOptional(),
            abortConfig: z
              .intersection(
                IoTJobAbortConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
                  }),
              )
              .exactOptional(),
            timeoutConfig: z
              .intersection(
                IoTJobTimeoutConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about an IoT job configuration.' })
          .exactOptional(),
        deploymentPolicies: z
          .object({
            failureHandlingPolicy: z
              .intersection(
                DeploymentFailureHandlingPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
                  }),
              )
              .exactOptional(),
            componentUpdatePolicy: z
              .intersection(
                DeploymentComponentUpdatePolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
                  }),
              )
              .exactOptional(),
            configurationValidationPolicy: z
              .intersection(
                DeploymentConfigurationValidationPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information about policies that define how a deployment updates components and handles failure.',
          })
          .exactOptional(),
        parentTargetArn: z
          .string()
          .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)
          .meta({
            description:
              'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2ComponentsArn: t.procedure
    .input(
      z.object({
        recipeOutputFormat: z.enum(['JSON', 'YAML']).exactOptional(),
        arn: z
          .string()
          .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
      }),
    )
    .output(GetComponentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassV2ComponentsArn: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevicesCoreDeviceThingName: t.procedure
    .input(z.object({ coreDeviceThingName: z.string().min(1).max(128) }))
    .output(GetCoreDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassV2CoreDevicesCoreDeviceThingName: t.procedure
    .input(z.object({ coreDeviceThingName: z.string().min(1).max(128) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2DeploymentsDeploymentId: t.procedure
    .input(z.object({ deploymentId: z.string().min(1) }))
    .output(GetDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassV2DeploymentsDeploymentId: t.procedure
    .input(z.object({ deploymentId: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2ComponentsArnMetadata: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
      }),
    )
    .output(DescribeComponentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2ComponentsArnArtifactsArtifactName: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
        artifactName: z.string().min(1),
      }),
    )
    .output(GetComponentVersionArtifactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(z.object({ thingName: z.string().min(1).max(128) }))
    .output(GetConnectivityInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(
      z.object({
        thingName: z.string().min(1).max(128),
        ConnectivityInfo: z
          .array(ConnectivityInfoSchema)
          .meta({ description: 'The connectivity information for the core device.' }),
      }),
    )
    .output(UpdateConnectivityInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevices: t.procedure
    .input(
      z.object({
        coreDeviceThingName: z.string().min(1).max(128),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListClientDevicesAssociatedWithCoreDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2ComponentsArnVersions: t.procedure
    .input(
      z.object({
        arn: z.string().regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListComponentVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2Components: t.procedure
    .input(
      z.object({
        scope: z.enum(['PRIVATE', 'PUBLIC']).exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListComponentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevices: t.procedure
    .input(
      z.object({
        thingGroupArn: z
          .string()
          .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)
          .exactOptional(),
        status: z.enum(['HEALTHY', 'UNHEALTHY']).exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListCoreDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeployments: t.procedure
    .input(
      z.object({
        coreDeviceThingName: z.string().min(1).max(128),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListEffectiveDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponents: t.procedure
    .input(
      z.object({
        coreDeviceThingName: z.string().min(1).max(128),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        topologyFilter: z.enum(['ALL', 'ROOT']).exactOptional(),
      }),
    )
    .output(ListInstalledComponentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2ResolveComponentCandidates: t.procedure
    .input(
      z.object({
        platform: z
          .object({
            name: z
              .intersection(
                NonEmptyStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
                  }),
              )
              .exactOptional(),
            attributes: z
              .intersection(
                PlatformAttributesMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about a platform that a component supports.' })
          .exactOptional(),
        componentCandidates: z
          .array(ComponentCandidateSchema)
          .meta({ description: 'The list of components to resolve.' })
          .exactOptional(),
      }),
    )
    .output(ResolveComponentCandidatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
