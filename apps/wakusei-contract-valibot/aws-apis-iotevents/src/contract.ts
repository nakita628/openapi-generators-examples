import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        alarmModelName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
          ),
        ),
        alarmModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A description that tells you what the alarm model detects.'),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
            ),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('A non-negative integer that reflects the severity level of the alarm.'),
          ),
        ),
        alarmRule: v.pipe(
          v.partial(
            v.object({
              simpleRule: v.intersect([
                SimpleRuleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A rule that compares an input property value to a threshold value with a comparison operator.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Defines when your alarm is invoked.'),
        ),
        alarmNotification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                notificationActions: v.intersect([
                  NotificationActionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about one or more notification actions.'),
          ),
        ),
        alarmEventActions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                alarmActions: v.intersect([
                  AlarmActionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about one or more alarm actions.'),
          ),
        ),
        alarmCapabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                initializationConfiguration: v.intersect([
                  InitializationConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                    ),
                  ),
                ]),
                acknowledgeFlow: v.intersect([
                  AcknowledgeFlowSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies whether to get notified for alarm state changes.'),
                  ),
                ]),
              }),
            ),
            v.description('Contains the configuration information of alarm state changes.'),
          ),
        ),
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
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        detectorModelName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the detector model.'),
        ),
        detectorModelDefinition: v.pipe(
          v.partial(
            v.object({
              states: v.intersect([
                StatesSchema,
                v.pipe(v.any(), v.description('Information about the states of the detector.')),
              ]),
              initialStateName: v.intersect([
                StateNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The state that is entered at the creation of each detector (instance).',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information that defines how a detector operates.'),
        ),
        detectorModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the detector model.'),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
            ),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the detector model.'),
          ),
        ),
        evaluationMethod: v.optional(
          v.pipe(
            v.picklist(['BATCH', 'SERIAL']),
            v.description(
              'Information about the order in which events are evaluated and how actions are executed. ',
            ),
          ),
        ),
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
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        inputName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The name you want to give to the input.'),
        ),
        inputDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the input.'),
          ),
        ),
        inputDefinition: v.pipe(
          v.partial(
            v.object({
              attributes: v.intersect([
                AttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The definition of the input.'),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the input.'),
          ),
        ),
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
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        version: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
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
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        alarmModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('The description of the alarm model.'),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('A non-negative integer that reflects the severity level of the alarm.'),
          ),
        ),
        alarmRule: v.pipe(
          v.partial(
            v.object({
              simpleRule: v.intersect([
                SimpleRuleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A rule that compares an input property value to a threshold value with a comparison operator.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Defines when your alarm is invoked.'),
        ),
        alarmNotification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                notificationActions: v.intersect([
                  NotificationActionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about one or more notification actions.'),
          ),
        ),
        alarmEventActions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                alarmActions: v.intersect([
                  AlarmActionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about one or more alarm actions.'),
          ),
        ),
        alarmCapabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                initializationConfiguration: v.intersect([
                  InitializationConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                    ),
                  ),
                ]),
                acknowledgeFlow: v.intersect([
                  AcknowledgeFlowSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies whether to get notified for alarm state changes.'),
                  ),
                ]),
              }),
            ),
            v.description('Contains the configuration information of alarm state changes.'),
          ),
        ),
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
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        version: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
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
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        detectorModelDefinition: v.pipe(
          v.partial(
            v.object({
              states: v.intersect([
                StatesSchema,
                v.pipe(v.any(), v.description('Information about the states of the detector.')),
              ]),
              initialStateName: v.intersect([
                StateNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The state that is entered at the creation of each detector (instance).',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information that defines how a detector operates.'),
        ),
        detectorModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the detector model.'),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        ),
        evaluationMethod: v.optional(
          v.pipe(
            v.picklist(['BATCH', 'SERIAL']),
            v.description(
              'Information about the order in which events are evaluated and how actions are executed. ',
            ),
          ),
        ),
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
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        inputName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        inputName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        inputDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the input.'),
          ),
        ),
        inputDefinition: v.pipe(
          v.partial(
            v.object({
              attributes: v.intersect([
                AttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The definition of the input.'),
        ),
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
      v.object({
        inputName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
    .input(v.object({ analysisId: v.string() }))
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
      v.object({
        loggingOptions: v.pipe(
          v.partial(
            v.object({
              roleArn: v.intersect([
                AmazonResourceNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
                  ),
                ),
              ]),
              level: v.intersect([
                LoggingLevelSchema,
                v.pipe(v.any(), v.description('The logging level.')),
              ]),
              enabled: v.intersect([
                LoggingEnabledSchema,
                v.pipe(v.any(), v.description('If TRUE, logging is enabled for AWS IoT Events.')),
              ]),
              detectorDebugOptions: v.intersect([
                DetectorDebugOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The values of the AWS IoT Events logging options.'),
        ),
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
      v.object({
        analysisId: v.string(),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        inputIdentifier: v.pipe(
          v.partial(
            v.object({
              iotEventsInputIdentifier: v.intersect([
                IotEventsInputIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description(' The identifier of the input routed to AWS IoT Events. '),
                ),
              ]),
              iotSiteWiseInputIdentifier: v.intersect([
                IotSiteWiseInputIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description(' The identifer of the input routed from AWS IoT SiteWise. '),
                ),
              ]),
            }),
          ),
          v.description(' The identifer of the input. '),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
            v.description(' The maximum number of results to be returned per request. '),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(' The token that you can use to return the next set of results. '),
          ),
        ),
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
    .input(v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)) }))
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
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        tags: v.pipe(
          v.array(TagSchema),
          v.description('The new or modified tags for the resource.'),
        ),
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
      v.object({
        detectorModelDefinition: v.pipe(
          v.partial(
            v.object({
              states: v.intersect([
                StatesSchema,
                v.pipe(v.any(), v.description('Information about the states of the detector.')),
              ]),
              initialStateName: v.intersect([
                StateNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The state that is entered at the creation of each detector (instance).',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information that defines how a detector operates.'),
        ),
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
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
