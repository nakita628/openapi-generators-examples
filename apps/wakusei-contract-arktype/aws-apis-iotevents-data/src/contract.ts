import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AcknowledgeAlarmActionRequestSchema,
  BatchAcknowledgeAlarmResponseSchema,
  BatchDeleteDetectorResponseSchema,
  BatchDisableAlarmResponseSchema,
  BatchEnableAlarmResponseSchema,
  BatchPutMessageResponseSchema,
  BatchResetAlarmResponseSchema,
  BatchSnoozeAlarmResponseSchema,
  BatchUpdateDetectorResponseSchema,
  DeleteDetectorRequestSchema,
  DescribeAlarmResponseSchema,
  DescribeDetectorResponseSchema,
  DisableAlarmActionRequestSchema,
  EnableAlarmActionRequestSchema,
  ListAlarmsResponseSchema,
  ListDetectorsResponseSchema,
  MessageSchema,
  ResetAlarmActionRequestSchema,
  SnoozeAlarmActionRequestSchema,
  UpdateDetectorRequestSchema,
} from './components'

export const contract = {
  postAlarmsAcknowledge: oc
    .route({
      method: 'POST',
      path: '/alarms/acknowledge',
      description:
        'Acknowledges one or more alarms. The alarms change to the <code>ACKNOWLEDGED</code> state after you acknowledge them.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        acknowledgeActionRequests: type(type(AcknowledgeAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchAcknowledgeAlarmResponseSchema),
  postDetectorsDelete: oc
    .route({
      method: 'POST',
      path: '/detectors/delete',
      description:
        'Deletes one or more detectors that were created. When a detector is deleted, its state will be cleared and the detector will be removed from the list of detectors. The deleted detector will no longer appear if referenced in the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_ListDetectors.html">ListDetectors</a> API call.',
      successDescription: 'Success',
    })
    .input(
      type({
        detectors: type(type(DeleteDetectorRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The list of one or more detectors to be deleted.'),
      }),
    )
    .output(BatchDeleteDetectorResponseSchema),
  postAlarmsDisable: oc
    .route({
      method: 'POST',
      path: '/alarms/disable',
      description:
        'Disables one or more alarms. The alarms change to the <code>DISABLED</code> state after you disable them.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        disableActionRequests: type(type(DisableAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of disable action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchDisableAlarmResponseSchema),
  postAlarmsEnable: oc
    .route({
      method: 'POST',
      path: '/alarms/enable',
      description:
        'Enables one or more alarms. The alarms change to the <code>NORMAL</code> state after you enable them.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        enableActionRequests: type(type(EnableAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of enable action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchEnableAlarmResponseSchema),
  postInputsMessages: oc
    .route({
      method: 'POST',
      path: '/inputs/messages',
      description:
        'Sends a set of messages to the IoT Events system. Each message payload is transformed into the input you specify (<code>"inputName"</code>) and ingested into any detectors that monitor that input. If multiple messages are sent, the order in which the messages are processed isn\'t guaranteed. To guarantee ordering, you must send messages one at a time and wait for a successful response.',
      successDescription: 'Success',
    })
    .input(
      type({
        messages: type(type(MessageSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
          ),
      }),
    )
    .output(BatchPutMessageResponseSchema),
  postAlarmsReset: oc
    .route({
      method: 'POST',
      path: '/alarms/reset',
      description:
        'Resets one or more alarms. The alarms return to the <code>NORMAL</code> state after you reset them.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        resetActionRequests: type(type(ResetAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of reset action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchResetAlarmResponseSchema),
  postAlarmsSnooze: oc
    .route({
      method: 'POST',
      path: '/alarms/snooze',
      description:
        'Changes one or more alarms to the snooze mode. The alarms change to the <code>SNOOZE_DISABLED</code> state after you set them to the snooze mode.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        snoozeActionRequests: type(type(SnoozeAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of snooze action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchSnoozeAlarmResponseSchema),
  postDetectors: oc
    .route({
      method: 'POST',
      path: '/detectors',
      description:
        'Updates the state, variable values, and timer settings of one or more detectors (instances) of a specified detector model.',
      successDescription: 'Success',
    })
    .input(
      type({
        detectors: type(type(UpdateDetectorRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of detectors (instances) to update, along with the values to update.',
          ),
      }),
    )
    .output(BatchUpdateDetectorResponseSchema),
  getAlarmsAlarmModelNameKeyValues: oc
    .route({
      method: 'GET',
      path: '/alarms/{alarmModelName}/keyValues/',
      description: 'Retrieves information about an alarm.',
      successDescription: 'Success',
    })
    .input(
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'keyValue?': type('string')
          .and(/^[a-zA-Z0-9\-_:]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeAlarmResponseSchema),
  getDetectorsDetectorModelNameKeyValues: oc
    .route({
      method: 'GET',
      path: '/detectors/{detectorModelName}/keyValues/',
      description: 'Returns information about the specified detector (instance).',
      successDescription: 'Success',
    })
    .input(
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'keyValue?': type('string')
          .and(/^[a-zA-Z0-9\-_:]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeDetectorResponseSchema),
  getAlarmsAlarmModelName: oc
    .route({
      method: 'GET',
      path: '/alarms/{alarmModelName}',
      description:
        'Lists one or more alarms. The operation returns only the metadata associated with each alarm.',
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
    .output(ListAlarmsResponseSchema),
  getDetectorsDetectorModelName: oc
    .route({
      method: 'GET',
      path: '/detectors/{detectorModelName}',
      description: 'Lists detectors (the instances of a detector model).',
      successDescription: 'Success',
    })
    .input(
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'stateName?': type('string')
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
    .output(ListDetectorsResponseSchema),
}
