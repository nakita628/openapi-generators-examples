import * as z from 'zod'

export const RequestIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(64)

export type RequestIdSchema = z.infer<typeof RequestIdSchema>

export const ErrorCodeSchema = z.enum([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'InternalFailureException',
  'ServiceUnavailableException',
  'ThrottlingException',
])

export type ErrorCodeSchema = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessageSchema = z.infer<typeof ErrorMessageSchema>

export const BatchAlarmActionErrorEntrySchema = z
  .object({
    requestId: z
      .intersection(
        RequestIdSchema,
        z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains error messages associated with one of the following requests:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchAcknowledgeAlarm.html">BatchAcknowledgeAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDisableAlarm.html">BatchDisableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchEnableAlarm.html">BatchEnableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchResetAlarm.html">BatchResetAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchSnoozeAlarm.html">BatchSnoozeAlarm</a> </p> </li> </ul>',
  })

export type BatchAlarmActionErrorEntrySchema = z.infer<typeof BatchAlarmActionErrorEntrySchema>

export const BatchAlarmActionErrorEntriesSchema = z.array(BatchAlarmActionErrorEntrySchema)

export type BatchAlarmActionErrorEntriesSchema = z.infer<typeof BatchAlarmActionErrorEntriesSchema>

export const BatchAcknowledgeAlarmResponseSchema = z.object({
  errorEntries: z
    .intersection(
      BatchAlarmActionErrorEntriesSchema,
      z
        .any()
        .meta({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
    )
    .exactOptional(),
})

export type BatchAcknowledgeAlarmResponseSchema = z.infer<
  typeof BatchAcknowledgeAlarmResponseSchema
>

export const AlarmModelNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)

export type AlarmModelNameSchema = z.infer<typeof AlarmModelNameSchema>

export const KeyValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-_:]+$/)
  .min(1)
  .max(128)

export type KeyValueSchema = z.infer<typeof KeyValueSchema>

export const NoteSchema = z.string().max(256)

export type NoteSchema = z.infer<typeof NoteSchema>

export const AcknowledgeAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z
          .any()
          .meta({ description: 'The note that you can leave when you acknowledge the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to acknowledge the alarm.' })

export type AcknowledgeAlarmActionRequestSchema = z.infer<
  typeof AcknowledgeAlarmActionRequestSchema
>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestExceptionSchema = z.infer<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureExceptionSchema = z.infer<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableExceptionSchema = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const MessageIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(64)

export type MessageIdSchema = z.infer<typeof MessageIdSchema>

export const BatchDeleteDetectorErrorEntrySchema = z
  .object({
    messageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the message that caused the error. (See the value of the <code>"messageId"</code> in the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDeleteDetector.html#iotevents-iotevents-data_BatchDeleteDetector-request-detectors">detectors</a> object of the <code>DeleteDetectorRequest</code>.)',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains error messages associated with the deletion request.' })

export type BatchDeleteDetectorErrorEntrySchema = z.infer<
  typeof BatchDeleteDetectorErrorEntrySchema
>

export const BatchDeleteDetectorErrorEntriesSchema = z.array(BatchDeleteDetectorErrorEntrySchema)

export type BatchDeleteDetectorErrorEntriesSchema = z.infer<
  typeof BatchDeleteDetectorErrorEntriesSchema
>

export const BatchDeleteDetectorResponseSchema = z.object({
  batchDeleteDetectorErrorEntries: z
    .intersection(
      BatchDeleteDetectorErrorEntriesSchema,
      z
        .any()
        .meta({
          description:
            'A list of errors associated with the request, or an empty array (<code>[]</code>) if there are no errors. Each error entry contains a <code>messageId</code> that helps you identify the entry that failed.',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteDetectorResponseSchema = z.infer<typeof BatchDeleteDetectorResponseSchema>

export const DetectorModelNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)

export type DetectorModelNameSchema = z.infer<typeof DetectorModelNameSchema>

export const DeleteDetectorRequestSchema = z
  .object({
    messageId: z.intersection(
      MessageIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID to assign to the <code>DeleteDetectorRequest</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
        }),
    ),
    detectorModelName: z.intersection(
      DetectorModelNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the detector model that was used to create the detector instance.',
        }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateDetectorModel.html#iotevents-CreateDetectorModel-request-key">key</a> used to identify the detector. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information used to delete the detector model.' })

export type DeleteDetectorRequestSchema = z.infer<typeof DeleteDetectorRequestSchema>

export const BatchDisableAlarmResponseSchema = z.object({
  errorEntries: z
    .intersection(
      BatchAlarmActionErrorEntriesSchema,
      z
        .any()
        .meta({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
    )
    .exactOptional(),
})

export type BatchDisableAlarmResponseSchema = z.infer<typeof BatchDisableAlarmResponseSchema>

export const DisableAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you disable the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information used to disable the alarm.' })

export type DisableAlarmActionRequestSchema = z.infer<typeof DisableAlarmActionRequestSchema>

export const BatchEnableAlarmResponseSchema = z.object({
  errorEntries: z
    .intersection(
      BatchAlarmActionErrorEntriesSchema,
      z
        .any()
        .meta({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
    )
    .exactOptional(),
})

export type BatchEnableAlarmResponseSchema = z.infer<typeof BatchEnableAlarmResponseSchema>

export const EnableAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you enable the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to enable the alarm.' })

export type EnableAlarmActionRequestSchema = z.infer<typeof EnableAlarmActionRequestSchema>

export const BatchPutMessageErrorEntrySchema = z
  .object({
    messageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the message that caused the error. (See the value corresponding to the <code>"messageId"</code> key in the <code>"message"</code> object.)',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the errors encountered.' })

export type BatchPutMessageErrorEntrySchema = z.infer<typeof BatchPutMessageErrorEntrySchema>

export const BatchPutMessageErrorEntriesSchema = z.array(BatchPutMessageErrorEntrySchema)

export type BatchPutMessageErrorEntriesSchema = z.infer<typeof BatchPutMessageErrorEntriesSchema>

export const BatchPutMessageResponseSchema = z.object({
  BatchPutMessageErrorEntries: z
    .intersection(
      BatchPutMessageErrorEntriesSchema,
      z.any().meta({ description: 'A list of any errors encountered when sending the messages.' }),
    )
    .exactOptional(),
})

export type BatchPutMessageResponseSchema = z.infer<typeof BatchPutMessageResponseSchema>

export const EphemeralInputNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)
  .min(1)
  .max(128)

export type EphemeralInputNameSchema = z.infer<typeof EphemeralInputNameSchema>

export const PayloadSchema = z.string()

export type PayloadSchema = z.infer<typeof PayloadSchema>

export const EpochMilliTimestampSchema = z.int().min(1).max(9223372036854776000)

export type EpochMilliTimestampSchema = z.infer<typeof EpochMilliTimestampSchema>

export const TimestampValueSchema = z
  .object({
    timeInMillis: z
      .intersection(
        EpochMilliTimestampSchema,
        z.any().meta({ description: 'The value of the timestamp, in the Unix epoch format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a timestamp.' })

export type TimestampValueSchema = z.infer<typeof TimestampValueSchema>

export const MessageSchema = z
  .object({
    messageId: z.intersection(
      MessageIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID to assign to the message. Within each batch sent, each <code>"messageId"</code> must be unique.',
        }),
    ),
    inputName: z.intersection(
      EphemeralInputNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the input into which the message payload is transformed.',
        }),
    ),
    payload: z.intersection(
      PayloadSchema,
      z
        .any()
        .meta({
          description:
            'The payload of the message. This can be a JSON string or a Base-64-encoded string representing binary data (in which case you must decode it).',
        }),
    ),
    timestamp: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The timestamp associated with the message.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a message.' })

export type MessageSchema = z.infer<typeof MessageSchema>

export const BatchResetAlarmResponseSchema = z.object({
  errorEntries: z
    .intersection(
      BatchAlarmActionErrorEntriesSchema,
      z
        .any()
        .meta({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
    )
    .exactOptional(),
})

export type BatchResetAlarmResponseSchema = z.infer<typeof BatchResetAlarmResponseSchema>

export const ResetAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you reset the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to reset the alarm.' })

export type ResetAlarmActionRequestSchema = z.infer<typeof ResetAlarmActionRequestSchema>

export const BatchSnoozeAlarmResponseSchema = z.object({
  errorEntries: z
    .intersection(
      BatchAlarmActionErrorEntriesSchema,
      z
        .any()
        .meta({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
    )
    .exactOptional(),
})

export type BatchSnoozeAlarmResponseSchema = z.infer<typeof BatchSnoozeAlarmResponseSchema>

export const SnoozeDurationSchema = z.int()

export type SnoozeDurationSchema = z.infer<typeof SnoozeDurationSchema>

export const SnoozeAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you snooze the alarm.' }),
      )
      .exactOptional(),
    snoozeDuration: z.intersection(
      SnoozeDurationSchema,
      z
        .any()
        .meta({
          description:
            'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
        }),
    ),
  })
  .meta({ description: 'Information needed to snooze the alarm.' })

export type SnoozeAlarmActionRequestSchema = z.infer<typeof SnoozeAlarmActionRequestSchema>

export const BatchUpdateDetectorErrorEntrySchema = z
  .object({
    messageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>"messageId"</code> of the update request that caused the error. (The value of the <code>"messageId"</code> in the update request <code>"Detector"</code> object.)',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the error that occurred when attempting to update a detector.',
  })

export type BatchUpdateDetectorErrorEntrySchema = z.infer<
  typeof BatchUpdateDetectorErrorEntrySchema
>

export const BatchUpdateDetectorErrorEntriesSchema = z.array(BatchUpdateDetectorErrorEntrySchema)

export type BatchUpdateDetectorErrorEntriesSchema = z.infer<
  typeof BatchUpdateDetectorErrorEntriesSchema
>

export const BatchUpdateDetectorResponseSchema = z.object({
  batchUpdateDetectorErrorEntries: z
    .intersection(
      BatchUpdateDetectorErrorEntriesSchema,
      z
        .any()
        .meta({
          description:
            'A list of those detector updates that resulted in errors. (If an error is listed here, the specific update did not occur.)',
        }),
    )
    .exactOptional(),
})

export type BatchUpdateDetectorResponseSchema = z.infer<typeof BatchUpdateDetectorResponseSchema>

export const StateNameSchema = z.string().min(1).max(128)

export type StateNameSchema = z.infer<typeof StateNameSchema>

export const VariableNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .min(1)
  .max(128)

export type VariableNameSchema = z.infer<typeof VariableNameSchema>

export const VariableValueSchema = z.string().min(1).max(1024)

export type VariableValueSchema = z.infer<typeof VariableValueSchema>

export const VariableDefinitionSchema = z
  .object({
    name: z.intersection(
      VariableNameSchema,
      z.any().meta({ description: 'The name of the variable.' }),
    ),
    value: z.intersection(
      VariableValueSchema,
      z.any().meta({ description: 'The new value of the variable.' }),
    ),
  })
  .meta({ description: 'The new value of the variable.' })

export type VariableDefinitionSchema = z.infer<typeof VariableDefinitionSchema>

export const VariableDefinitionsSchema = z.array(VariableDefinitionSchema)

export type VariableDefinitionsSchema = z.infer<typeof VariableDefinitionsSchema>

export const TimerNameSchema = z.string().min(1).max(128)

export type TimerNameSchema = z.infer<typeof TimerNameSchema>

export const SecondsSchema = z.int()

export type SecondsSchema = z.infer<typeof SecondsSchema>

export const TimerDefinitionSchema = z
  .object({
    name: z.intersection(TimerNameSchema, z.any().meta({ description: 'The name of the timer.' })),
    seconds: z.intersection(
      SecondsSchema,
      z
        .any()
        .meta({
          description:
            'The new setting of the timer (the number of seconds before the timer elapses).',
        }),
    ),
  })
  .meta({ description: 'The new setting of a timer.' })

export type TimerDefinitionSchema = z.infer<typeof TimerDefinitionSchema>

export const TimerDefinitionsSchema = z.array(TimerDefinitionSchema)

export type TimerDefinitionsSchema = z.infer<typeof TimerDefinitionsSchema>

export const DetectorStateDefinitionSchema = z
  .object({
    stateName: z.intersection(
      StateNameSchema,
      z.any().meta({ description: 'The name of the new state of the detector (instance).' }),
    ),
    variables: z.intersection(
      VariableDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            "The new values of the detector's variables. Any variable whose value isn't specified is cleared.",
        }),
    ),
    timers: z.intersection(
      TimerDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            "The new values of the detector's timers. Any timer whose value isn't specified is cleared, and its timeout event won't occur.",
        }),
    ),
  })
  .meta({
    description: 'The new state, variable values, and timer settings of the detector (instance).',
  })

export type DetectorStateDefinitionSchema = z.infer<typeof DetectorStateDefinitionSchema>

export const UpdateDetectorRequestSchema = z
  .object({
    messageId: z.intersection(
      MessageIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID to assign to the detector update <code>"message"</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
        }),
    ),
    detectorModelName: z.intersection(
      DetectorModelNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the detector model that created the detectors (instances).',
        }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the input key attribute (identifying the device or system) that caused the creation of this detector (instance).',
          }),
      )
      .exactOptional(),
    state: z.intersection(
      DetectorStateDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'The new state, variable values, and timer settings of the detector (instance).',
        }),
    ),
  })
  .meta({ description: 'Information used to update the detector (instance).' })

export type UpdateDetectorRequestSchema = z.infer<typeof UpdateDetectorRequestSchema>

export const AlarmModelVersionSchema = z.string().min(1).max(128)

export type AlarmModelVersionSchema = z.infer<typeof AlarmModelVersionSchema>

export const AlarmStateNameSchema = z.enum([
  'DISABLED',
  'NORMAL',
  'ACTIVE',
  'ACKNOWLEDGED',
  'SNOOZE_DISABLED',
  'LATCHED',
])

export type AlarmStateNameSchema = z.infer<typeof AlarmStateNameSchema>

export const InputPropertyValueSchema = z.string()

export type InputPropertyValueSchema = z.infer<typeof InputPropertyValueSchema>

export const ComparisonOperatorSchema = z.enum([
  'GREATER',
  'GREATER_OR_EQUAL',
  'LESS',
  'LESS_OR_EQUAL',
  'EQUAL',
  'NOT_EQUAL',
])

export type ComparisonOperatorSchema = z.infer<typeof ComparisonOperatorSchema>

export const ThresholdValueSchema = z.string()

export type ThresholdValueSchema = z.infer<typeof ThresholdValueSchema>

export const SimpleRuleEvaluationSchema = z
  .object({
    inputPropertyValue: z
      .intersection(
        InputPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the input property, on the left side of the comparison operator.',
          }),
      )
      .exactOptional(),
    operator: z
      .intersection(
        ComparisonOperatorSchema,
        z.any().meta({ description: 'The comparison operator.' }),
      )
      .exactOptional(),
    thresholdValue: z
      .intersection(
        ThresholdValueSchema,
        z
          .any()
          .meta({
            description: 'The threshold value, on the right side of the comparison operator.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to compare two values with a comparison operator.' })

export type SimpleRuleEvaluationSchema = z.infer<typeof SimpleRuleEvaluationSchema>

export const RuleEvaluationSchema = z
  .object({
    simpleRuleEvaluation: z
      .intersection(
        SimpleRuleEvaluationSchema,
        z
          .any()
          .meta({
            description: 'Information needed to compare two values with a comparison operator.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to evaluate data.' })

export type RuleEvaluationSchema = z.infer<typeof RuleEvaluationSchema>

export const CustomerActionNameSchema = z.enum([
  'SNOOZE',
  'ENABLE',
  'DISABLE',
  'ACKNOWLEDGE',
  'RESET',
])

export type CustomerActionNameSchema = z.infer<typeof CustomerActionNameSchema>

export const SnoozeActionConfigurationSchema = z
  .object({
    snoozeDuration: z
      .intersection(
        SnoozeDurationSchema,
        z
          .any()
          .meta({
            description:
              'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you snooze the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of a snooze action.' })

export type SnoozeActionConfigurationSchema = z.infer<typeof SnoozeActionConfigurationSchema>

export const EnableActionConfigurationSchema = z
  .object({
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you enable the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of an enable action.' })

export type EnableActionConfigurationSchema = z.infer<typeof EnableActionConfigurationSchema>

export const DisableActionConfigurationSchema = z
  .object({
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you disable the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of a disable action.' })

export type DisableActionConfigurationSchema = z.infer<typeof DisableActionConfigurationSchema>

export const AcknowledgeActionConfigurationSchema = z
  .object({
    note: z
      .intersection(
        NoteSchema,
        z
          .any()
          .meta({ description: 'The note that you can leave when you acknowledge the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of an acknowledge action.' })

export type AcknowledgeActionConfigurationSchema = z.infer<
  typeof AcknowledgeActionConfigurationSchema
>

export const ResetActionConfigurationSchema = z
  .object({
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you reset the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of a reset action.' })

export type ResetActionConfigurationSchema = z.infer<typeof ResetActionConfigurationSchema>

export const CustomerActionSchema = z
  .object({
    actionName: z
      .intersection(
        CustomerActionNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the action. The action name can be one of the following values:</p> <ul> <li> <p> <code>SNOOZE</code> - When you snooze the alarm, the alarm state changes to <code>SNOOZE_DISABLED</code>.</p> </li> <li> <p> <code>ENABLE</code> - When you enable the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> <li> <p> <code>DISABLE</code> - When you disable the alarm, the alarm state changes to <code>DISABLED</code>.</p> </li> <li> <p> <code>ACKNOWLEDGE</code> - When you acknowledge the alarm, the alarm state changes to <code>ACKNOWLEDGED</code>.</p> </li> <li> <p> <code>RESET</code> - When you reset the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> </ul> <p>For more information, see the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_AlarmState.html">AlarmState</a> API.</p>',
          }),
      )
      .exactOptional(),
    snoozeActionConfiguration: z
      .intersection(
        SnoozeActionConfigurationSchema,
        z.any().meta({ description: 'Contains the configuration information of a snooze action.' }),
      )
      .exactOptional(),
    enableActionConfiguration: z
      .intersection(
        EnableActionConfigurationSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of an enable action.' }),
      )
      .exactOptional(),
    disableActionConfiguration: z
      .intersection(
        DisableActionConfigurationSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of a disable action.' }),
      )
      .exactOptional(),
    acknowledgeActionConfiguration: z
      .intersection(
        AcknowledgeActionConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Contains the configuration information of an acknowledge action.',
          }),
      )
      .exactOptional(),
    resetActionConfiguration: z
      .intersection(
        ResetActionConfigurationSchema,
        z.any().meta({ description: 'Contains the configuration information of a reset action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the action that you can take to respond to the alarm.',
  })

export type CustomerActionSchema = z.infer<typeof CustomerActionSchema>

export const EventTypeSchema = z.literal('STATE_CHANGE')

export type EventTypeSchema = z.infer<typeof EventTypeSchema>

export const TriggerTypeSchema = z.literal('SNOOZE_TIMEOUT')

export type TriggerTypeSchema = z.infer<typeof TriggerTypeSchema>

export const StateChangeConfigurationSchema = z
  .object({
    triggerType: z
      .intersection(
        TriggerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The trigger type. If the value is <code>SNOOZE_TIMEOUT</code>, the snooze duration ends and the alarm automatically changes to the <code>NORMAL</code> state.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of alarm state changes.' })

export type StateChangeConfigurationSchema = z.infer<typeof StateChangeConfigurationSchema>

export const SystemEventSchema = z
  .object({
    eventType: z
      .intersection(
        EventTypeSchema,
        z
          .any()
          .meta({
            description:
              'The event type. If the value is <code>STATE_CHANGE</code>, the event contains information about alarm state changes.',
          }),
      )
      .exactOptional(),
    stateChangeConfiguration: z
      .intersection(
        StateChangeConfigurationSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of alarm state changes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about alarm state changes.' })

export type SystemEventSchema = z.infer<typeof SystemEventSchema>

export const AlarmStateSchema = z
  .object({
    stateName: z
      .intersection(
        AlarmStateNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ruleEvaluation: z
      .intersection(
        RuleEvaluationSchema,
        z.any().meta({ description: 'Information needed to evaluate data.' }),
      )
      .exactOptional(),
    customerAction: z
      .intersection(
        CustomerActionSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the action that you can take to respond to the alarm.',
          }),
      )
      .exactOptional(),
    systemEvent: z
      .intersection(
        SystemEventSchema,
        z.any().meta({ description: 'Contains information about alarm state changes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the current state of the alarm.' })

export type AlarmStateSchema = z.infer<typeof AlarmStateSchema>

export const SeveritySchema = z.int().min(0).max(2147483647)

export type SeveritySchema = z.infer<typeof SeveritySchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const AlarmSchema = z
  .object({
    alarmModelName: z
      .intersection(
        AlarmModelNameSchema,
        z.any().meta({ description: 'The name of the alarm model.' }),
      )
      .exactOptional(),
    alarmModelVersion: z
      .intersection(
        AlarmModelVersionSchema,
        z.any().meta({ description: 'The version of the alarm model.' }),
      )
      .exactOptional(),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    alarmState: z
      .intersection(
        AlarmStateSchema,
        z.any().meta({ description: 'Contains information about the current state of the alarm.' }),
      )
      .exactOptional(),
    severity: z
      .intersection(
        SeveritySchema,
        z
          .any()
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the alarm was created, in the Unix epoch format.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time the alarm was last updated, in the Unix epoch format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an alarm.' })

export type AlarmSchema = z.infer<typeof AlarmSchema>

export const DescribeAlarmResponseSchema = z.object({
  alarm: z
    .intersection(
      AlarmSchema,
      z.any().meta({ description: 'Contains information about an alarm.' }),
    )
    .exactOptional(),
})

export type DescribeAlarmResponseSchema = z.infer<typeof DescribeAlarmResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DetectorModelVersionSchema = z.string().min(1).max(128)

export type DetectorModelVersionSchema = z.infer<typeof DetectorModelVersionSchema>

export const VariableSchema = z
  .object({
    name: z.intersection(
      VariableNameSchema,
      z.any().meta({ description: 'The name of the variable.' }),
    ),
    value: z.intersection(
      VariableValueSchema,
      z.any().meta({ description: 'The current value of the variable.' }),
    ),
  })
  .meta({ description: 'The current state of the variable.' })

export type VariableSchema = z.infer<typeof VariableSchema>

export const VariablesSchema = z.array(VariableSchema)

export type VariablesSchema = z.infer<typeof VariablesSchema>

export const TimerSchema = z
  .object({
    name: z.intersection(TimerNameSchema, z.any().meta({ description: 'The name of the timer.' })),
    timestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The expiration time for the timer.' }),
    ),
  })
  .meta({ description: 'The current state of a timer.' })

export type TimerSchema = z.infer<typeof TimerSchema>

export const TimersSchema = z.array(TimerSchema)

export type TimersSchema = z.infer<typeof TimersSchema>

export const DetectorStateSchema = z
  .object({
    stateName: z.intersection(
      StateNameSchema,
      z.any().meta({ description: 'The name of the state.' }),
    ),
    variables: z.intersection(
      VariablesSchema,
      z.any().meta({ description: "The current values of the detector's variables." }),
    ),
    timers: z.intersection(
      TimersSchema,
      z.any().meta({ description: "The current state of the detector's timers." }),
    ),
  })
  .meta({ description: 'Information about the current state of the detector instance.' })

export type DetectorStateSchema = z.infer<typeof DetectorStateSchema>

export const DetectorSchema = z
  .object({
    detectorModelName: z
      .intersection(
        DetectorModelNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the detector model that created this detector (instance).',
          }),
      )
      .exactOptional(),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
          }),
      )
      .exactOptional(),
    detectorModelVersion: z
      .intersection(
        DetectorModelVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of the detector model that created this detector (instance).',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        DetectorStateSchema,
        z.any().meta({ description: 'The current state of the detector (instance).' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector (instance) was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector (instance) was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the detector (instance).' })

export type DetectorSchema = z.infer<typeof DetectorSchema>

export const DescribeDetectorResponseSchema = z.object({
  detector: z
    .intersection(
      DetectorSchema,
      z.any().meta({ description: 'Information about the detector (instance).' }),
    )
    .exactOptional(),
})

export type DescribeDetectorResponseSchema = z.infer<typeof DescribeDetectorResponseSchema>

export const AlarmSummarySchema = z
  .object({
    alarmModelName: z
      .intersection(
        AlarmModelNameSchema,
        z.any().meta({ description: 'The name of the alarm model.' }),
      )
      .exactOptional(),
    alarmModelVersion: z
      .intersection(
        AlarmModelVersionSchema,
        z.any().meta({ description: 'The version of the alarm model.' }),
      )
      .exactOptional(),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    stateName: z
      .intersection(
        AlarmStateNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the alarm was created, in the Unix epoch format.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time the alarm was last updated, in the Unix epoch format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a summary of an alarm.' })

export type AlarmSummarySchema = z.infer<typeof AlarmSummarySchema>

export const AlarmSummariesSchema = z.array(AlarmSummarySchema)

export type AlarmSummariesSchema = z.infer<typeof AlarmSummariesSchema>

export const NextTokenSchema = z.string()

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const ListAlarmsResponseSchema = z.object({
  alarmSummaries: z
    .intersection(
      AlarmSummariesSchema,
      z.any().meta({ description: 'A list that summarizes each alarm.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListAlarmsResponseSchema = z.infer<typeof ListAlarmsResponseSchema>

export const DetectorStateSummarySchema = z
  .object({
    stateName: z
      .intersection(StateNameSchema, z.any().meta({ description: 'The name of the state.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the detector state.' })

export type DetectorStateSummarySchema = z.infer<typeof DetectorStateSummarySchema>

export const DetectorSummarySchema = z
  .object({
    detectorModelName: z
      .intersection(
        DetectorModelNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the detector model that created this detector (instance).',
          }),
      )
      .exactOptional(),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
          }),
      )
      .exactOptional(),
    detectorModelVersion: z
      .intersection(
        DetectorModelVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of the detector model that created this detector (instance).',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        DetectorStateSummarySchema,
        z.any().meta({ description: 'The current state of the detector (instance).' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector (instance) was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector (instance) was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the detector (instance).' })

export type DetectorSummarySchema = z.infer<typeof DetectorSummarySchema>

export const DetectorSummariesSchema = z.array(DetectorSummarySchema)

export type DetectorSummariesSchema = z.infer<typeof DetectorSummariesSchema>

export const ListDetectorsResponseSchema = z.object({
  detectorSummaries: z
    .intersection(
      DetectorSummariesSchema,
      z
        .any()
        .meta({ description: 'A list of summary information about the detectors (instances).' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListDetectorsResponseSchema = z.infer<typeof ListDetectorsResponseSchema>

export const AcknowledgeAlarmActionRequestsSchema = z
  .array(AcknowledgeAlarmActionRequestSchema)
  .min(1)

export type AcknowledgeAlarmActionRequestsSchema = z.infer<
  typeof AcknowledgeAlarmActionRequestsSchema
>

export const BatchAcknowledgeAlarmRequestSchema = z.object({
  acknowledgeActionRequests: z.intersection(
    AcknowledgeAlarmActionRequestsSchema,
    z
      .any()
      .meta({
        description:
          'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
      }),
  ),
})

export type BatchAcknowledgeAlarmRequestSchema = z.infer<typeof BatchAcknowledgeAlarmRequestSchema>

export const DeleteDetectorRequestsSchema = z.array(DeleteDetectorRequestSchema).min(1)

export type DeleteDetectorRequestsSchema = z.infer<typeof DeleteDetectorRequestsSchema>

export const BatchDeleteDetectorRequestSchema = z.object({
  detectors: z.intersection(
    DeleteDetectorRequestsSchema,
    z.any().meta({ description: 'The list of one or more detectors to be deleted.' }),
  ),
})

export type BatchDeleteDetectorRequestSchema = z.infer<typeof BatchDeleteDetectorRequestSchema>

export const DisableAlarmActionRequestsSchema = z.array(DisableAlarmActionRequestSchema).min(1)

export type DisableAlarmActionRequestsSchema = z.infer<typeof DisableAlarmActionRequestsSchema>

export const BatchDisableAlarmRequestSchema = z.object({
  disableActionRequests: z.intersection(
    DisableAlarmActionRequestsSchema,
    z
      .any()
      .meta({
        description:
          'The list of disable action requests. You can specify up to 10 requests per operation.',
      }),
  ),
})

export type BatchDisableAlarmRequestSchema = z.infer<typeof BatchDisableAlarmRequestSchema>

export const EnableAlarmActionRequestsSchema = z.array(EnableAlarmActionRequestSchema).min(1)

export type EnableAlarmActionRequestsSchema = z.infer<typeof EnableAlarmActionRequestsSchema>

export const BatchEnableAlarmRequestSchema = z.object({
  enableActionRequests: z.intersection(
    EnableAlarmActionRequestsSchema,
    z
      .any()
      .meta({
        description:
          'The list of enable action requests. You can specify up to 10 requests per operation.',
      }),
  ),
})

export type BatchEnableAlarmRequestSchema = z.infer<typeof BatchEnableAlarmRequestSchema>

export const MessagesSchema = z.array(MessageSchema).min(1)

export type MessagesSchema = z.infer<typeof MessagesSchema>

export const BatchPutMessageRequestSchema = z.object({
  messages: z.intersection(
    MessagesSchema,
    z
      .any()
      .meta({
        description:
          'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
      }),
  ),
})

export type BatchPutMessageRequestSchema = z.infer<typeof BatchPutMessageRequestSchema>

export const ResetAlarmActionRequestsSchema = z.array(ResetAlarmActionRequestSchema).min(1)

export type ResetAlarmActionRequestsSchema = z.infer<typeof ResetAlarmActionRequestsSchema>

export const BatchResetAlarmRequestSchema = z.object({
  resetActionRequests: z.intersection(
    ResetAlarmActionRequestsSchema,
    z
      .any()
      .meta({
        description:
          'The list of reset action requests. You can specify up to 10 requests per operation.',
      }),
  ),
})

export type BatchResetAlarmRequestSchema = z.infer<typeof BatchResetAlarmRequestSchema>

export const SnoozeAlarmActionRequestsSchema = z.array(SnoozeAlarmActionRequestSchema).min(1)

export type SnoozeAlarmActionRequestsSchema = z.infer<typeof SnoozeAlarmActionRequestsSchema>

export const BatchSnoozeAlarmRequestSchema = z.object({
  snoozeActionRequests: z.intersection(
    SnoozeAlarmActionRequestsSchema,
    z
      .any()
      .meta({
        description:
          'The list of snooze action requests. You can specify up to 10 requests per operation.',
      }),
  ),
})

export type BatchSnoozeAlarmRequestSchema = z.infer<typeof BatchSnoozeAlarmRequestSchema>

export const UpdateDetectorRequestsSchema = z.array(UpdateDetectorRequestSchema).min(1)

export type UpdateDetectorRequestsSchema = z.infer<typeof UpdateDetectorRequestsSchema>

export const BatchUpdateDetectorRequestSchema = z.object({
  detectors: z.intersection(
    UpdateDetectorRequestsSchema,
    z
      .any()
      .meta({
        description:
          'The list of detectors (instances) to update, along with the values to update.',
      }),
  ),
})

export type BatchUpdateDetectorRequestSchema = z.infer<typeof BatchUpdateDetectorRequestSchema>

export const DescribeAlarmRequestSchema = z.object({})

export type DescribeAlarmRequestSchema = z.infer<typeof DescribeAlarmRequestSchema>

export const DescribeDetectorRequestSchema = z.object({})

export type DescribeDetectorRequestSchema = z.infer<typeof DescribeDetectorRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(250)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListAlarmsRequestSchema = z.object({})

export type ListAlarmsRequestSchema = z.infer<typeof ListAlarmsRequestSchema>

export const ListDetectorsRequestSchema = z.object({})

export type ListDetectorsRequestSchema = z.infer<typeof ListDetectorsRequestSchema>
