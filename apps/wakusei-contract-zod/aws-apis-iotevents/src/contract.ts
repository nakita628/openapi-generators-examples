import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcknowledgeFlowSchema,
  AlarmActionsSchema,
  AmazonResourceNameSchema,
  AttributesSchema,
  CreateAlarmModelResponseSchema,
  CreateDetectorModelResponseSchema,
  CreateInputResponseSchema,
  DeleteAlarmModelResponseSchema,
  DeleteDetectorModelResponseSchema,
  DeleteInputResponseSchema,
  DescribeAlarmModelResponseSchema,
  DescribeDetectorModelAnalysisResponseSchema,
  DescribeDetectorModelResponseSchema,
  DescribeInputResponseSchema,
  DescribeLoggingOptionsResponseSchema,
  DetectorDebugOptionsSchema,
  GetDetectorModelAnalysisResultsResponseSchema,
  InitializationConfigurationSchema,
  IotEventsInputIdentifierSchema,
  IotSiteWiseInputIdentifierSchema,
  ListAlarmModelVersionsResponseSchema,
  ListAlarmModelsResponseSchema,
  ListDetectorModelVersionsResponseSchema,
  ListDetectorModelsResponseSchema,
  ListInputRoutingsResponseSchema,
  ListInputsResponseSchema,
  ListTagsForResourceResponseSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
  NotificationActionsSchema,
  SimpleRuleSchema,
  StartDetectorModelAnalysisResponseSchema,
  StateNameSchema,
  StatesSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
  UpdateAlarmModelResponseSchema,
  UpdateDetectorModelResponseSchema,
  UpdateInputResponseSchema,
} from './components'

export const contract = {
  getAlarmModels: oc
    .route({
      method: 'GET',
      path: '/alarm-models',
      description:
        'Lists the alarm models that you created. The operation returns only the metadata associated with each alarm model.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListAlarmModelsResponseSchema),
  postAlarmModels: oc
    .route({
      method: 'POST',
      path: '/alarm-models',
      description:
        'Creates an alarm model to monitor an AWS IoT Events input attribute. You can use the alarm to get notified when the value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/create-alarms.html">Create an alarm model</a> in the <i>AWS IoT Events Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128)
          .meta({
            description:
              "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
          }),
        alarmModelDescription: z
          .string()
          .max(128)
          .meta({ description: 'A description that tells you what the alarm model detects.' })
          .exactOptional(),
        roleArn: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
          })
          .exactOptional(),
        key: z
          .string()
          .regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
          .min(1)
          .max(128)
          .meta({
            description:
              'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          })
          .exactOptional(),
        severity: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          })
          .exactOptional(),
        alarmRule: z
          .object({
            simpleRule: z
              .intersection(
                SimpleRuleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A rule that compares an input property value to a threshold value with a comparison operator.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Defines when your alarm is invoked.' }),
        alarmNotification: z
          .object({
            notificationActions: z
              .intersection(
                NotificationActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more notification actions.' })
          .exactOptional(),
        alarmEventActions: z
          .object({
            alarmActions: z
              .intersection(
                AlarmActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more alarm actions.' })
          .exactOptional(),
        alarmCapabilities: z
          .object({
            initializationConfiguration: z
              .intersection(
                InitializationConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
            acknowledgeFlow: z
              .intersection(
                AcknowledgeFlowSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies whether to get notified for alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains the configuration information of alarm state changes.' })
          .exactOptional(),
      }),
    )
    .output(CreateAlarmModelResponseSchema),
  getDetectorModels: oc
    .route({
      method: 'GET',
      path: '/detector-models',
      description:
        'Lists the detector models you have created. Only the metadata associated with each detector model is returned.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListDetectorModelsResponseSchema),
  postDetectorModels: oc
    .route({
      method: 'POST',
      path: '/detector-models',
      description: 'Creates a detector model.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the detector model.' }),
        detectorModelDefinition: z
          .object({
            states: z
              .intersection(
                StatesSchema,
                z.any().meta({ description: 'Information about the states of the detector.' }),
              )
              .exactOptional(),
            initialStateName: z
              .intersection(
                StateNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The state that is entered at the creation of each detector (instance).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that defines how a detector operates.' }),
        detectorModelDescription: z
          .string()
          .max(128)
          .meta({ description: 'A brief description of the detector model.' })
          .exactOptional(),
        key: z
          .string()
          .regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
          .min(1)
          .max(128)
          .meta({
            description:
              'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
          })
          .exactOptional(),
        roleArn: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the detector model.' })
          .exactOptional(),
        evaluationMethod: z
          .enum(['BATCH', 'SERIAL'])
          .meta({
            description:
              'Information about the order in which events are evaluated and how actions are executed. ',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDetectorModelResponseSchema),
  getInputs: oc
    .route({
      method: 'GET',
      path: '/inputs',
      description: 'Lists the inputs you have created.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListInputsResponseSchema),
  postInputs: oc
    .route({
      method: 'POST',
      path: '/inputs',
      description: 'Creates an input.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        inputName: z
          .string()
          .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .min(1)
          .max(128)
          .meta({ description: 'The name you want to give to the input.' }),
        inputDescription: z
          .string()
          .max(128)
          .meta({ description: 'A brief description of the input.' })
          .exactOptional(),
        inputDefinition: z
          .object({
            attributes: z
              .intersection(
                AttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The definition of the input.' }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the input.' })
          .exactOptional(),
      }),
    )
    .output(CreateInputResponseSchema),
  getAlarmModelsAlarmModelName: oc
    .route({
      method: 'GET',
      path: '/alarm-models/{alarmModelName}',
      description:
        "Retrieves information about an alarm model. If you don't specify a value for the <code>alarmModelVersion</code> parameter, the latest version is returned.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        version: z.string().min(1).max(128).exactOptional(),
      }),
    )
    .output(DescribeAlarmModelResponseSchema),
  postAlarmModelsAlarmModelName: oc
    .route({
      method: 'POST',
      path: '/alarm-models/{alarmModelName}',
      description:
        'Updates an alarm model. Any alarms that were created based on the previous version are deleted and then created again as new data arrives.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        alarmModelDescription: z
          .string()
          .max(128)
          .meta({ description: 'The description of the alarm model.' })
          .exactOptional(),
        roleArn: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
        severity: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          })
          .exactOptional(),
        alarmRule: z
          .object({
            simpleRule: z
              .intersection(
                SimpleRuleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A rule that compares an input property value to a threshold value with a comparison operator.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Defines when your alarm is invoked.' }),
        alarmNotification: z
          .object({
            notificationActions: z
              .intersection(
                NotificationActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more notification actions.' })
          .exactOptional(),
        alarmEventActions: z
          .object({
            alarmActions: z
              .intersection(
                AlarmActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more alarm actions.' })
          .exactOptional(),
        alarmCapabilities: z
          .object({
            initializationConfiguration: z
              .intersection(
                InitializationConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
            acknowledgeFlow: z
              .intersection(
                AcknowledgeFlowSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies whether to get notified for alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains the configuration information of alarm state changes.' })
          .exactOptional(),
      }),
    )
    .output(UpdateAlarmModelResponseSchema),
  deleteAlarmModelsAlarmModelName: oc
    .route({
      method: 'DELETE',
      path: '/alarm-models/{alarmModelName}',
      description:
        "Deletes an alarm model. Any alarm instances that were created based on this alarm model are also deleted. This action can't be undone.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteAlarmModelResponseSchema),
  getDetectorModelsDetectorModelName: oc
    .route({
      method: 'GET',
      path: '/detector-models/{detectorModelName}',
      description:
        'Describes a detector model. If the <code>version</code> parameter is not specified, information about the latest version is returned.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        version: z.string().min(1).max(128).exactOptional(),
      }),
    )
    .output(DescribeDetectorModelResponseSchema),
  postDetectorModelsDetectorModelName: oc
    .route({
      method: 'POST',
      path: '/detector-models/{detectorModelName}',
      description:
        'Updates a detector model. Detectors (instances) spawned by the previous version are deleted and then re-created as new inputs arrive.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        detectorModelDefinition: z
          .object({
            states: z
              .intersection(
                StatesSchema,
                z.any().meta({ description: 'Information about the states of the detector.' }),
              )
              .exactOptional(),
            initialStateName: z
              .intersection(
                StateNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The state that is entered at the creation of each detector (instance).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that defines how a detector operates.' }),
        detectorModelDescription: z
          .string()
          .max(128)
          .meta({ description: 'A brief description of the detector model.' })
          .exactOptional(),
        roleArn: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          }),
        evaluationMethod: z
          .enum(['BATCH', 'SERIAL'])
          .meta({
            description:
              'Information about the order in which events are evaluated and how actions are executed. ',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateDetectorModelResponseSchema),
  deleteDetectorModelsDetectorModelName: oc
    .route({
      method: 'DELETE',
      path: '/detector-models/{detectorModelName}',
      description:
        'Deletes a detector model. Any active instances of the detector model are also deleted.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteDetectorModelResponseSchema),
  getInputsInputName: oc
    .route({
      method: 'GET',
      path: '/inputs/{inputName}',
      description: 'Describes an input.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        inputName: z
          .string()
          .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeInputResponseSchema),
  putInputsInputName: oc
    .route({
      method: 'PUT',
      path: '/inputs/{inputName}',
      description: 'Updates an input.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        inputName: z
          .string()
          .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .min(1)
          .max(128),
        inputDescription: z
          .string()
          .max(128)
          .meta({ description: 'A brief description of the input.' })
          .exactOptional(),
        inputDefinition: z
          .object({
            attributes: z
              .intersection(
                AttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The definition of the input.' }),
      }),
    )
    .output(UpdateInputResponseSchema),
  deleteInputsInputName: oc
    .route({
      method: 'DELETE',
      path: '/inputs/{inputName}',
      description: 'Deletes an input.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        inputName: z
          .string()
          .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteInputResponseSchema),
  getAnalysisDetectorModelsAnalysisId: oc
    .route({
      method: 'GET',
      path: '/analysis/detector-models/{analysisId}',
      description:
        '<p>Retrieves runtime information about a detector model analysis.</p> <note> <p>After AWS IoT Events starts analyzing your detector model, you have up to 24 hours to retrieve the analysis results.</p> </note>',
      successDescription: 'Success',
    })
    .input(z.object({ analysisId: z.string() }))
    .output(DescribeDetectorModelAnalysisResponseSchema),
  getLogging: oc
    .route({
      method: 'GET',
      path: '/logging',
      description: 'Retrieves the current settings of the AWS IoT Events logging options.',
      successDescription: 'Success',
    })
    .output(DescribeLoggingOptionsResponseSchema),
  putLogging: oc
    .route({
      method: 'PUT',
      path: '/logging',
      description:
        '<p>Sets or updates the AWS IoT Events logging options.</p> <p>If you update the value of any <code>loggingOptions</code> field, it takes up to one minute for the change to take effect. If you change the policy attached to the role you specified in the <code>roleArn</code> field (for example, to correct an invalid policy), it takes up to five minutes for that change to take effect.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        loggingOptions: z
          .object({
            roleArn: z
              .intersection(
                AmazonResourceNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
                  }),
              )
              .exactOptional(),
            level: z
              .intersection(LoggingLevelSchema, z.any().meta({ description: 'The logging level.' }))
              .exactOptional(),
            enabled: z
              .intersection(
                LoggingEnabledSchema,
                z.any().meta({ description: 'If TRUE, logging is enabled for AWS IoT Events.' }),
              )
              .exactOptional(),
            detectorDebugOptions: z
              .intersection(
                DetectorDebugOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The values of the AWS IoT Events logging options.' }),
      }),
    ),
  getAnalysisDetectorModelsAnalysisIdResults: oc
    .route({
      method: 'GET',
      path: '/analysis/detector-models/{analysisId}/results',
      description:
        '<p>Retrieves one or more analysis results of the detector model.</p> <note> <p>After AWS IoT Events starts analyzing your detector model, you have up to 24 hours to retrieve the analysis results.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analysisId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetDetectorModelAnalysisResultsResponseSchema),
  getAlarmModelsAlarmModelNameVersions: oc
    .route({
      method: 'GET',
      path: '/alarm-models/{alarmModelName}/versions',
      description:
        'Lists all the versions of an alarm model. The operation returns only the metadata associated with each alarm model version.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListAlarmModelVersionsResponseSchema),
  getDetectorModelsDetectorModelNameVersions: oc
    .route({
      method: 'GET',
      path: '/detector-models/{detectorModelName}/versions',
      description:
        'Lists all the versions of a detector model. Only the metadata associated with each detector model version is returned.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListDetectorModelVersionsResponseSchema),
  postInputRoutings: oc
    .route({
      method: 'POST',
      path: '/input-routings',
      description: ' Lists one or more input routings. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        inputIdentifier: z
          .object({
            iotEventsInputIdentifier: z
              .intersection(
                IotEventsInputIdentifierSchema,
                z
                  .any()
                  .meta({ description: ' The identifier of the input routed to AWS IoT Events. ' }),
              )
              .exactOptional(),
            iotSiteWiseInputIdentifier: z
              .intersection(
                IotSiteWiseInputIdentifierSchema,
                z
                  .any()
                  .meta({
                    description: ' The identifer of the input routed from AWS IoT SiteWise. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: ' The identifer of the input. ' }),
        maxResults: z
          .int()
          .min(1)
          .max(250)
          .meta({ description: ' The maximum number of results to be returned per request. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: ' The token that you can use to return the next set of results. ' })
          .exactOptional(),
      }),
    )
    .output(ListInputRoutingsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags#resourceArn',
      description: 'Lists the tags (metadata) you have assigned to the resource.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string().min(1).max(2048) }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags#resourceArn',
      description:
        'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(1).max(2048),
        tags: z
          .array(TagSchema)
          .meta({ description: 'The new or modified tags for the resource.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  postAnalysisDetectorModels: oc
    .route({
      method: 'POST',
      path: '/analysis/detector-models/',
      description:
        'Performs an analysis of your detector model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-analyze-api.html">Troubleshooting a detector model</a> in the <i>AWS IoT Events Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        detectorModelDefinition: z
          .object({
            states: z
              .intersection(
                StatesSchema,
                z.any().meta({ description: 'Information about the states of the detector.' }),
              )
              .exactOptional(),
            initialStateName: z
              .intersection(
                StateNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The state that is entered at the creation of each detector (instance).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that defines how a detector operates.' }),
      }),
    )
    .output(StartDetectorModelAnalysisResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags#resourceArn&tagKeys',
      description: 'Removes the given tags (metadata) from the resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(1).max(2048),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
