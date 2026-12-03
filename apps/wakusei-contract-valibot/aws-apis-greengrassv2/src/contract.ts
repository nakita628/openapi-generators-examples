import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
  ListTagsForResourceResponseSchema,
  NonEmptyStringSchema,
  PlatformAttributesMapSchema,
  ResolveComponentCandidatesResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateConnectivityInfoResponseSchema,
} from './components'

export const contract = {
  getGreengrassServicerole: oc
    .route({
      method: 'GET',
      path: '/greengrass/servicerole',
      description:
        'Gets the service role associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of client devices and manage core device connectivity information. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-service-role.html">Greengrass service role</a> in the <i>IoT Greengrass Version 2 Developer Guide</i>.',
      successDescription: 'Success',
    })
    .output(GetServiceRoleForAccountResponseSchema),
  putGreengrassServicerole: oc
    .route({
      method: 'PUT',
      path: '/greengrass/servicerole',
      description:
        'Associates a Greengrass service role with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of client devices and manage core device connectivity information. The role must include the <a href="https://console.aws.amazon.com/iam/home#/policies/arn:awsiam::aws:policy/service-role/AWSGreengrassResourceAccessRolePolicy">AWSGreengrassResourceAccessRolePolicy</a> managed policy or a custom policy that defines equivalent permissions for the IoT Greengrass features that you use. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-service-role.html">Greengrass service role</a> in the <i>IoT Greengrass Version 2 Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RoleArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
          ),
        ),
      }),
    )
    .output(AssociateServiceRoleToAccountResponseSchema),
  deleteGreengrassServicerole: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/servicerole',
      description:
        'Disassociates the Greengrass service role from IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. Without a service role, IoT Greengrass can\'t verify the identity of client devices or manage core device connectivity information. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-service-role.html">Greengrass service role</a> in the <i>IoT Greengrass Version 2 Developer Guide</i>.',
      successDescription: 'Success',
    })
    .output(DisassociateServiceRoleFromAccountResponseSchema),
  postGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevices: oc
    .route({
      method: 'POST',
      path: '/greengrass/v2/coreDevices/{coreDeviceThingName}/associateClientDevices',
      description:
        '<p>Associates a list of client devices with a core device. Use this API operation to specify which client devices can discover a core device through cloud discovery. With cloud discovery, client devices connect to IoT Greengrass to retrieve associated core devices\' connectivity information and certificates. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-cloud-discovery.html">Configure cloud discovery</a> in the <i>IoT Greengrass V2 Developer Guide</i>.</p> <note> <p>Client devices are local IoT devices that connect to and communicate with an IoT Greengrass core device over MQTT. You can connect client devices to a core device to sync MQTT messages and data to Amazon Web Services IoT Core and interact with client devices in Greengrass components. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interact-with-local-iot-devices.html">Interact with local IoT devices</a> in the <i>IoT Greengrass V2 Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        entries: v.optional(
          v.pipe(
            v.pipe(
              v.array(AssociateClientDeviceWithCoreDeviceEntrySchema),
              v.minLength(1),
              v.maxLength(100),
            ),
            v.description('The list of client devices to associate.'),
          ),
        ),
      }),
    )
    .output(BatchAssociateClientDeviceWithCoreDeviceResponseSchema),
  postGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevices: oc
    .route({
      method: 'POST',
      path: '/greengrass/v2/coreDevices/{coreDeviceThingName}/disassociateClientDevices',
      description:
        "Disassociates a list of client devices from a core device. After you disassociate a client device from a core device, the client device won't be able to use cloud discovery to retrieve the core device's connectivity information and certificates.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        entries: v.optional(
          v.pipe(
            v.pipe(
              v.array(DisassociateClientDeviceFromCoreDeviceEntrySchema),
              v.minLength(1),
              v.maxLength(100),
            ),
            v.description('The list of client devices to disassociate.'),
          ),
        ),
      }),
    )
    .output(BatchDisassociateClientDeviceFromCoreDeviceResponseSchema),
  postGreengrassV2DeploymentsDeploymentIdCancel: oc
    .route({
      method: 'POST',
      path: '/greengrass/v2/deployments/{deploymentId}/cancel',
      description:
        "Cancels a deployment. This operation cancels the deployment for devices that haven't yet received it. If a device already received the deployment, this operation doesn't change anything for that device.",
      successDescription: 'Success',
    })
    .input(v.object({ deploymentId: v.pipe(v.string(), v.minCodePoints(1)) }))
    .output(CancelDeploymentResponseSchema),
  postGreengrassV2CreateComponentVersion: oc
    .route({
      method: 'POST',
      path: '/greengrass/v2/createComponentVersion',
      description:
        '<p>Creates a component. Components are software that run on Greengrass core devices. After you develop and test a component on your core device, you can use this operation to upload your component to IoT Greengrass. Then, you can deploy the component to other core devices.</p> <p>You can use this operation to do the following:</p> <ul> <li> <p> <b>Create components from recipes</b> </p> <p>Create a component from a recipe, which is a file that defines the component\'s metadata, parameters, dependencies, lifecycle, artifacts, and platform capability. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/component-recipe-reference.html">IoT Greengrass component recipe reference</a> in the <i>IoT Greengrass V2 Developer Guide</i>.</p> <p>To create a component from a recipe, specify <code>inlineRecipe</code> when you call this operation.</p> </li> <li> <p> <b>Create components from Lambda functions</b> </p> <p>Create a component from an Lambda function that runs on IoT Greengrass. This creates a recipe and artifacts from the Lambda function\'s deployment package. You can use this operation to migrate Lambda functions from IoT Greengrass V1 to IoT Greengrass V2.</p> <p>This function only accepts Lambda functions that use the following runtimes:</p> <ul> <li> <p>Python 2.7 – <code>python2.7</code> </p> </li> <li> <p>Python 3.7 – <code>python3.7</code> </p> </li> <li> <p>Python 3.8 – <code>python3.8</code> </p> </li> <li> <p>Python 3.9 – <code>python3.9</code> </p> </li> <li> <p>Java 8 – <code>java8</code> </p> </li> <li> <p>Java 11 – <code>java11</code> </p> </li> <li> <p>Node.js 10 – <code>nodejs10.x</code> </p> </li> <li> <p>Node.js 12 – <code>nodejs12.x</code> </p> </li> <li> <p>Node.js 14 – <code>nodejs14.x</code> </p> </li> </ul> <p>To create a component from a Lambda function, specify <code>lambdaFunction</code> when you call this operation.</p> <note> <p>IoT Greengrass currently supports Lambda functions on only Linux core devices.</p> </note> </li> </ul>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          inlineRecipe: v.pipe(
            v.string(),
            v.description(
              "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
            ),
          ),
          lambdaFunction: v.pipe(
            v.partial(
              v.object({
                lambdaArn: v.intersect([
                  NonEmptyStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
                    ),
                  ),
                ]),
                componentName: v.intersect([
                  ComponentNameStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
                    ),
                  ),
                ]),
                componentVersion: v.intersect([
                  ComponentVersionStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
                    ),
                  ),
                ]),
                componentPlatforms: v.intersect([
                  ComponentPlatformListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The platforms that the component version supports.'),
                  ),
                ]),
                componentDependencies: v.intersect([
                  ComponentDependencyMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The component versions on which this Lambda function component depends.',
                    ),
                  ),
                ]),
                componentLambdaParameters: v.intersect([
                  LambdaExecutionParametersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains information about an Lambda function to import to create a component.',
            ),
          ),
          tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
            ),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
            ),
          ),
        }),
      ),
    )
    .output(CreateComponentVersionResponseSchema),
  getGreengrassV2Deployments: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/deployments',
      description: 'Retrieves a paginated list of deployments.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        targetArn: v.optional(
          v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)),
        ),
        historyFilter: v.optional(v.picklist(['ALL', 'LATEST_ONLY'])),
        parentTargetArn: v.optional(
          v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListDeploymentsResponseSchema),
  postGreengrassV2Deployments: oc
    .route({
      method: 'POST',
      path: '/greengrass/v2/deployments',
      description:
        '<p>Creates a continuous deployment for a target, which is a Greengrass core device or group of core devices. When you add a new core device to a group of core devices that has a deployment, IoT Greengrass deploys that group\'s deployment to the new device.</p> <p>You can define one deployment for each target. When you create a new deployment for a target that has an existing deployment, you replace the previous deployment. IoT Greengrass applies the new deployment to the target devices.</p> <p>Every deployment has a revision number that indicates how many deployment revisions you define for a target. Use this operation to create a new revision of an existing deployment.</p> <p>For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.</p>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        targetArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
          ),
        ),
        deploymentName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The name of the deployment.'),
          ),
        ),
        components: v.optional(
          v.pipe(
            v.record(v.string(), ComponentDeploymentSpecificationSchema),
            v.description(
              "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
            ),
          ),
        ),
        iotJobConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                jobExecutionsRolloutConfig: v.intersect([
                  IoTJobExecutionsRolloutConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
                    ),
                  ),
                ]),
                abortConfig: v.intersect([
                  IoTJobAbortConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
                    ),
                  ),
                ]),
                timeoutConfig: v.intersect([
                  IoTJobTimeoutConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about an IoT job configuration.'),
          ),
        ),
        deploymentPolicies: v.optional(
          v.pipe(
            v.partial(
              v.object({
                failureHandlingPolicy: v.intersect([
                  DeploymentFailureHandlingPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
                    ),
                  ),
                ]),
                componentUpdatePolicy: v.intersect([
                  DeploymentComponentUpdatePolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
                    ),
                  ),
                ]),
                configurationValidationPolicy: v.intersect([
                  DeploymentConfigurationValidationPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains information about policies that define how a deployment updates components and handles failure.',
            ),
          ),
        ),
        parentTargetArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)),
            v.description(
              'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
            ),
          ),
        ),
      }),
    )
    .output(CreateDeploymentResponseSchema),
  getGreengrassV2ComponentsArn: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/components/{arn}',
      description: 'Gets the recipe for a version of a component.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
        ),
        recipeOutputFormat: v.optional(v.picklist(['JSON', 'YAML'])),
      }),
    )
    .output(GetComponentResponseSchema),
  deleteGreengrassV2ComponentsArn: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/v2/components/{arn}',
      description:
        "<p>Deletes a version of a component from IoT Greengrass.</p> <note> <p>This operation deletes the component's recipe and artifacts. As a result, deployments that refer to this component version will fail. If you have deployments that use this component version, you can remove the component from the deployment or update the deployment to use a valid version.</p> </note>",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
        ),
      }),
    ),
  getGreengrassV2CoreDevicesCoreDeviceThingName: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/coreDevices/{coreDeviceThingName}',
      description:
        '<p>Retrieves metadata for a Greengrass core device.</p> <note> <p>IoT Greengrass relies on individual devices to send status updates to the Amazon Web Services Cloud. If the IoT Greengrass Core software isn\'t running on the device, or if device isn\'t connected to the Amazon Web Services Cloud, then the reported status of that device might not reflect its current status. The status timestamp indicates when the device status was last updated.</p> <p>Core devices send status updates at the following times:</p> <ul> <li> <p>When the IoT Greengrass Core software starts</p> </li> <li> <p>When the core device receives a deployment from the Amazon Web Services Cloud</p> </li> <li> <p>When the status of any component on the core device becomes <code>BROKEN</code> </p> </li> <li> <p>At a <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html#greengrass-nucleus-component-configuration-fss">regular interval that you can configure</a>, which defaults to 24 hours</p> </li> <li> <p>For IoT Greengrass Core v2.7.0, the core device sends status updates upon local deployment and cloud deployment</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      }),
    )
    .output(GetCoreDeviceResponseSchema),
  deleteGreengrassV2CoreDevicesCoreDeviceThingName: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/v2/coreDevices/{coreDeviceThingName}',
      description:
        'Deletes a Greengrass core device, which is an IoT thing. This operation removes the core device from the list of core devices. This operation doesn\'t delete the IoT thing. For more information about how to delete the IoT thing, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_DeleteThing.html">DeleteThing</a> in the <i>IoT API Reference</i>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      }),
    ),
  getGreengrassV2DeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/deployments/{deploymentId}',
      description:
        'Gets a deployment. Deployments define the components that run on Greengrass core devices.',
      successDescription: 'Success',
    })
    .input(v.object({ deploymentId: v.pipe(v.string(), v.minCodePoints(1)) }))
    .output(GetDeploymentResponseSchema),
  deleteGreengrassV2DeploymentsDeploymentId: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/v2/deployments/{deploymentId}',
      description:
        '<p>Deletes a deployment. To delete an active deployment, you must first cancel it. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CancelDeployment.html">CancelDeployment</a>.</p> <p>Deleting a deployment doesn\'t affect core devices that run that deployment, because core devices store the deployment\'s configuration on the device. Additionally, core devices can roll back to a previous deployment that has been deleted.</p>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ deploymentId: v.pipe(v.string(), v.minCodePoints(1)) })),
  getGreengrassV2ComponentsArnMetadata: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/components/{arn}/metadata',
      description: 'Retrieves metadata for a version of a component.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
        ),
      }),
    )
    .output(DescribeComponentResponseSchema),
  getGreengrassV2ComponentsArnArtifactsArtifactName: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/components/{arn}/artifacts/{artifactName}',
      description:
        'Gets the pre-signed URL to download a public or a Lambda component artifact. Core devices call this operation to identify the URL that they can use to download an artifact to install.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
        ),
        artifactName: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(GetComponentVersionArtifactResponseSchema),
  getGreengrassThingsThingNameConnectivityInfo: oc
    .route({
      method: 'GET',
      path: '/greengrass/things/{thingName}/connectivityInfo',
      description:
        '<p>Retrieves connectivity information for a Greengrass core device.</p> <p>Connectivity information includes endpoints and ports where client devices can connect to an MQTT broker on the core device. When a client device calls the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-discover-api.html">IoT Greengrass discovery API</a>, IoT Greengrass returns connectivity information for all of the core devices where the client device can connect. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/connect-client-devices.html">Connect client devices to core devices</a> in the <i>IoT Greengrass Version 2 Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ thingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }))
    .output(GetConnectivityInfoResponseSchema),
  putGreengrassThingsThingNameConnectivityInfo: oc
    .route({
      method: 'PUT',
      path: '/greengrass/things/{thingName}/connectivityInfo',
      description:
        '<p>Updates connectivity information for a Greengrass core device.</p> <p>Connectivity information includes endpoints and ports where client devices can connect to an MQTT broker on the core device. When a client device calls the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-discover-api.html">IoT Greengrass discovery API</a>, IoT Greengrass returns connectivity information for all of the core devices where the client device can connect. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/connect-client-devices.html">Connect client devices to core devices</a> in the <i>IoT Greengrass Version 2 Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ConnectivityInfo: v.pipe(
          v.array(ConnectivityInfoSchema),
          v.description('The connectivity information for the core device.'),
        ),
      }),
    )
    .output(UpdateConnectivityInfoResponseSchema),
  getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevices: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/coreDevices/{coreDeviceThingName}/associatedClientDevices',
      description:
        'Retrieves a paginated list of client devices that are associated with a core device.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListClientDevicesAssociatedWithCoreDeviceResponseSchema),
  getGreengrassV2ComponentsArnVersions: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/components/{arn}/versions',
      description:
        'Retrieves a paginated list of all versions for a component. Greater versions are listed first.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListComponentVersionsResponseSchema),
  getGreengrassV2Components: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/components',
      description:
        'Retrieves a paginated list of component summaries. This list includes components that you have permission to view.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scope: v.optional(v.picklist(['PRIVATE', 'PUBLIC'])),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListComponentsResponseSchema),
  getGreengrassV2CoreDevices: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/coreDevices',
      description:
        '<p>Retrieves a paginated list of Greengrass core devices.</p> <note> <p>IoT Greengrass relies on individual devices to send status updates to the Amazon Web Services Cloud. If the IoT Greengrass Core software isn\'t running on the device, or if device isn\'t connected to the Amazon Web Services Cloud, then the reported status of that device might not reflect its current status. The status timestamp indicates when the device status was last updated.</p> <p>Core devices send status updates at the following times:</p> <ul> <li> <p>When the IoT Greengrass Core software starts</p> </li> <li> <p>When the core device receives a deployment from the Amazon Web Services Cloud</p> </li> <li> <p>When the status of any component on the core device becomes <code>BROKEN</code> </p> </li> <li> <p>At a <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html#greengrass-nucleus-component-configuration-fss">regular interval that you can configure</a>, which defaults to 24 hours</p> </li> <li> <p>For IoT Greengrass Core v2.7.0, the core device sends status updates upon local deployment and cloud deployment</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingGroupArn: v.optional(
          v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)),
        ),
        status: v.optional(v.picklist(['HEALTHY', 'UNHEALTHY'])),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListCoreDevicesResponseSchema),
  getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeployments: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/coreDevices/{coreDeviceThingName}/effectiveDeployments',
      description:
        'Retrieves a paginated list of deployment jobs that IoT Greengrass sends to Greengrass core devices.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListEffectiveDeploymentsResponseSchema),
  getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponents: oc
    .route({
      method: 'GET',
      path: '/greengrass/v2/coreDevices/{coreDeviceThingName}/installedComponents',
      description:
        "<p>Retrieves a paginated list of the components that a Greengrass core device runs. By default, this list doesn't include components that are deployed as dependencies of other components. To include dependencies in the response, set the <code>topologyFilter</code> parameter to <code>ALL</code>.</p> <note> <p>IoT Greengrass relies on individual devices to send status updates to the Amazon Web Services Cloud. If the IoT Greengrass Core software isn't running on the device, or if device isn't connected to the Amazon Web Services Cloud, then the reported status of that device might not reflect its current status. The status timestamp indicates when the device status was last updated.</p> <p>Core devices send status updates at the following times:</p> <ul> <li> <p>When the IoT Greengrass Core software starts</p> </li> <li> <p>When the core device receives a deployment from the Amazon Web Services Cloud</p> </li> <li> <p>When the status of any component on the core device becomes <code>BROKEN</code> </p> </li> <li> <p>At a <a href=\"https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html#greengrass-nucleus-component-configuration-fss\">regular interval that you can configure</a>, which defaults to 24 hours</p> </li> <li> <p>For IoT Greengrass Core v2.7.0, the core device sends status updates upon local deployment and cloud deployment</p> </li> </ul> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        topologyFilter: v.optional(v.picklist(['ALL', 'ROOT'])),
      }),
    )
    .output(ListInstalledComponentsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Retrieves the list of tags for an IoT Greengrass resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/,
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        "Adds tags to an IoT Greengrass resource. If a tag already exists for the resource, this operation updates the tag's value.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/,
          ),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postGreengrassV2ResolveComponentCandidates: oc
    .route({
      method: 'POST',
      path: '/greengrass/v2/resolveComponentCandidates',
      description:
        "<p>Retrieves a list of components that meet the component, version, and platform requirements of a deployment. Greengrass core devices call this operation when they receive a deployment to identify the components to install.</p> <p>This operation identifies components that meet all dependency requirements for a deployment. If the requirements conflict, then this operation returns an error and the deployment fails. For example, this occurs if component <code>A</code> requires version <code>&gt;2.0.0</code> and component <code>B</code> requires version <code>&lt;2.0.0</code> of a component dependency.</p> <p>When you specify the component candidates to resolve, IoT Greengrass compares each component's digest from the core device with the component's digest in the Amazon Web Services Cloud. If the digests don't match, then IoT Greengrass specifies to use the version from the Amazon Web Services Cloud.</p> <important> <p>To use this operation, you must use the data plane API endpoint and authenticate with an IoT device certificate. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/greengrass.html\">IoT Greengrass endpoints and quotas</a>.</p> </important>",
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          platform: v.pipe(
            v.partial(
              v.object({
                name: v.intersect([
                  NonEmptyStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
                    ),
                  ),
                ]),
                attributes: v.intersect([
                  PlatformAttributesMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about a platform that a component supports.'),
          ),
          componentCandidates: v.pipe(
            v.array(ComponentCandidateSchema),
            v.description('The list of components to resolve.'),
          ),
        }),
      ),
    )
    .output(ResolveComponentCandidatesResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes a tag from an IoT Greengrass resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/,
          ),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
