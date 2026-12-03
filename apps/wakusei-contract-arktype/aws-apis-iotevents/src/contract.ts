import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
          ),
        'alarmModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A description that tells you what the alarm model detects.'),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        'tags?': type(TagSchema)
          .array()
          .describe(
            '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
          ),
        'key?': type('string')
          .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          ),
        'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'A non-negative integer that reflects the severity level of the alarm.',
        ),
        alarmRule: type({
          'simpleRule?': type(SimpleRuleSchema).and(
            type('unknown').describe(
              'A rule that compares an input property value to a threshold value with a comparison operator.',
            ),
          ),
        }).describe('Defines when your alarm is invoked.'),
        'alarmNotification?': type({
          'notificationActions?': type(NotificationActionsSchema).and(
            type('unknown').describe(
              'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
            ),
          ),
        }).describe('Contains information about one or more notification actions.'),
        'alarmEventActions?': type({
          'alarmActions?': type(AlarmActionsSchema).and(
            type('unknown').describe(
              'Specifies one or more supported actions to receive notifications when the alarm state changes.',
            ),
          ),
        }).describe('Contains information about one or more alarm actions.'),
        'alarmCapabilities?': type({
          'initializationConfiguration?': type(InitializationConfigurationSchema).and(
            type('unknown').describe(
              'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
            ),
          ),
          'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
            type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
          ),
        }).describe('Contains the configuration information of alarm state changes.'),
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
      type({
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the detector model.'),
        detectorModelDefinition: type({
          'states?': type(StatesSchema).and(
            type('unknown').describe('Information about the states of the detector.'),
          ),
          'initialStateName?': type(StateNameSchema).and(
            type('unknown').describe(
              'The state that is entered at the creation of each detector (instance).',
            ),
          ),
        }).describe('Information that defines how a detector operates.'),
        'detectorModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A brief description of the detector model.'),
        'key?': type('string')
          .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
          ),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata that can be used to manage the detector model.'),
        'evaluationMethod?': type("'BATCH' | 'SERIAL'").describe(
          'Information about the order in which events are evaluated and how actions are executed. ',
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
      type({
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        inputName: type('string')
          .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name you want to give to the input.'),
        'inputDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A brief description of the input.'),
        inputDefinition: type({
          'attributes?': type(AttributesSchema).and(
            type('unknown').describe(
              'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
            ),
          ),
        }).describe('The definition of the input.'),
        'tags?': type(TagSchema).array().describe('Metadata that can be used to manage the input.'),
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
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'alarmModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The description of the alarm model.'),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'A non-negative integer that reflects the severity level of the alarm.',
        ),
        alarmRule: type({
          'simpleRule?': type(SimpleRuleSchema).and(
            type('unknown').describe(
              'A rule that compares an input property value to a threshold value with a comparison operator.',
            ),
          ),
        }).describe('Defines when your alarm is invoked.'),
        'alarmNotification?': type({
          'notificationActions?': type(NotificationActionsSchema).and(
            type('unknown').describe(
              'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
            ),
          ),
        }).describe('Contains information about one or more notification actions.'),
        'alarmEventActions?': type({
          'alarmActions?': type(AlarmActionsSchema).and(
            type('unknown').describe(
              'Specifies one or more supported actions to receive notifications when the alarm state changes.',
            ),
          ),
        }).describe('Contains information about one or more alarm actions.'),
        'alarmCapabilities?': type({
          'initializationConfiguration?': type(InitializationConfigurationSchema).and(
            type('unknown').describe(
              'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
            ),
          ),
          'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
            type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
          ),
        }).describe('Contains the configuration information of alarm state changes.'),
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
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        detectorModelDefinition: type({
          'states?': type(StatesSchema).and(
            type('unknown').describe('Information about the states of the detector.'),
          ),
          'initialStateName?': type(StateNameSchema).and(
            type('unknown').describe(
              'The state that is entered at the creation of each detector (instance).',
            ),
          ),
        }).describe('Information that defines how a detector operates.'),
        'detectorModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A brief description of the detector model.'),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        'evaluationMethod?': type("'BATCH' | 'SERIAL'").describe(
          'Information about the order in which events are evaluated and how actions are executed. ',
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
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        inputName: type('string')
          .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        inputName: type('string')
          .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'inputDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A brief description of the input.'),
        inputDefinition: type({
          'attributes?': type(AttributesSchema).and(
            type('unknown').describe(
              'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
            ),
          ),
        }).describe('The definition of the input.'),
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
      type({
        inputName: type('string')
          .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    .input(type({ analysisId: type('string') }))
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
      type({
        loggingOptions: type({
          'roleArn?': type(AmazonResourceNameSchema).and(
            type('unknown').describe(
              'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
            ),
          ),
          'level?': type(LoggingLevelSchema).and(type('unknown').describe('The logging level.')),
          'enabled?': type(LoggingEnabledSchema).and(
            type('unknown').describe('If TRUE, logging is enabled for AWS IoT Events.'),
          ),
          'detectorDebugOptions?': type(DetectorDebugOptionsSchema).and(
            type('unknown').describe(
              'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
            ),
          ),
        }).describe('The values of the AWS IoT Events logging options.'),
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
      type({
        analysisId: type('string'),
        'nextToken?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        inputIdentifier: type({
          'iotEventsInputIdentifier?': type(IotEventsInputIdentifierSchema).and(
            type('unknown').describe(' The identifier of the input routed to AWS IoT Events. '),
          ),
          'iotSiteWiseInputIdentifier?': type(IotSiteWiseInputIdentifierSchema).and(
            type('unknown').describe(' The identifer of the input routed from AWS IoT SiteWise. '),
          ),
        }).describe(' The identifer of the input. '),
        'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
          ' The maximum number of results to be returned per request. ',
        ),
        'nextToken?': type('string').describe(
          ' The token that you can use to return the next set of results. ',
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
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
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
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tags: type(TagSchema).array().describe('The new or modified tags for the resource.'),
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
      type({
        detectorModelDefinition: type({
          'states?': type(StatesSchema).and(
            type('unknown').describe('Information about the states of the detector.'),
          ),
          'initialStateName?': type(StateNameSchema).and(
            type('unknown').describe(
              'The state that is entered at the creation of each detector (instance).',
            ),
          ),
        }).describe('Information that defines how a detector operates.'),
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
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagKeySchema).array(),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
