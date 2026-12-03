import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BehaviorNameSchema,
  CancelDetectMitigationActionsTaskResponseSchema,
  DescribeDetectMitigationActionsTaskResponseSchema,
  ListDetectMitigationActionsExecutionsResponseSchema,
  ListDetectMitigationActionsTasksResponseSchema,
  MitigationActionNameSchema,
  SecurityProfileNameSchema,
  StartDetectMitigationActionsTaskResponseSchema,
  TargetViolationIdsForDetectMitigationActionsSchema,
  TimestampSchema,
} from '../components'

export const putDetectMitigationactionsTasksTaskIdCancel = os
  .route({
    method: 'PUT',
    path: '/detect/mitigationactions/tasks/{taskId}/cancel',
    description:
      '<p> Cancels a Device Defender ML Detect mitigation action. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelDetectMitigationActionsTask</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(CancelDetectMitigationActionsTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectMitigationactionsTasksTaskId = os
  .route({
    method: 'GET',
    path: '/detect/mitigationactions/tasks/{taskId}',
    description:
      '<p> Gets information about a Device Defender ML Detect mitigation action. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDetectMitigationActionsTask</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeDetectMitigationActionsTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDetectMitigationactionsTasksTaskId = os
  .route({
    method: 'PUT',
    path: '/detect/mitigationactions/tasks/{taskId}',
    description:
      '<p> Starts a Device Defender ML Detect mitigation actions task. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartDetectMitigationActionsTask</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      target: type({
        'violationIds?': type(TargetViolationIdsForDetectMitigationActionsSchema).and(
          type('unknown').describe(' The unique identifiers of the violations. '),
        ),
        'securityProfileName?': type(SecurityProfileNameSchema).and(
          type('unknown').describe(' The name of the security profile. '),
        ),
        'behaviorName?': type(BehaviorNameSchema).and(
          type('unknown').describe(' The name of the behavior. '),
        ),
      }).describe(' The target of a mitigation action task. '),
      actions: type(type(MitigationActionNameSchema).array())
        .and(type('1 <= unknown[] <= 5'))
        .describe(' The actions to be performed when a device has unexpected behavior. '),
      'violationEventOccurrenceRange?': type({
        'startTime?': type(TimestampSchema).and(
          type('unknown').describe(
            ' The start date and time of a time period in which violation events occurred. ',
          ),
        ),
        'endTime?': type(TimestampSchema).and(
          type('unknown').describe(
            ' The end date and time of a time period in which violation events occurred. ',
          ),
        ),
      }).describe(' Specifies the time period of which violation events occurred between. '),
      'includeOnlyActiveViolations?': type('boolean').describe(
        ' Specifies to list only active violations. ',
      ),
      'includeSuppressedAlerts?': type('boolean').describe(
        ' Specifies to include suppressed alerts. ',
      ),
      clientRequestToken: type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
        ),
    }),
  )
  .output(StartDetectMitigationActionsTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectMitigationactionsExecutions = os
  .route({
    method: 'GET',
    path: '/detect/mitigationactions/executions',
    description:
      '<p> Lists mitigation actions executions for a Device Defender ML Detect Security Profile. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDetectMitigationActionsExecutions</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'taskId?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'violationId?': type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'thingName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListDetectMitigationActionsExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectMitigationactionsTasksStartTimeEndTime = os
  .route({
    method: 'GET',
    path: '/detect/mitigationactions/tasks#startTime&endTime',
    description:
      '<p> List of Device Defender ML Detect mitigation actions tasks. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDetectMitigationActionsTasks</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': type('string'),
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(ListDetectMitigationActionsTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
