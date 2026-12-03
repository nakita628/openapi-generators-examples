import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddThingsToThingGroupParamsSchema,
  CreateMitigationActionResponseSchema,
  DeleteMitigationActionResponseSchema,
  DescribeMitigationActionResponseSchema,
  EnableIoTLoggingParamsSchema,
  ListMitigationActionsResponseSchema,
  PublishFindingToSnsParamsSchema,
  ReplaceDefaultPolicyVersionParamsSchema,
  TagSchema,
  UpdateCACertificateParamsSchema,
  UpdateDeviceCertificateParamsSchema,
  UpdateMitigationActionResponseSchema,
} from '../components'

export const getMitigationactionsActionsActionName = os
  .route({
    method: 'GET',
    path: '/mitigationactions/actions/{actionName}',
    description:
      '<p>Gets information about a mitigation action.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeMitigationAction</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      actionName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeMitigationActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMitigationactionsActionsActionName = os
  .route({
    method: 'POST',
    path: '/mitigationactions/actions/{actionName}',
    description:
      '<p>Defines an action that can be applied to audit findings by using StartAuditMitigationActionsTask. Only certain types of mitigation actions can be applied to specific check names. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-mitigation-actions.html">Mitigation actions</a>. Each mitigation action can apply only one type of change.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateMitigationAction</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      actionName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the IAM role that is used to apply the mitigation action.'),
      actionParams: type({
        'updateDeviceCertificateParams?': type(UpdateDeviceCertificateParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
          ),
        ),
        'updateCACertificateParams?': type(UpdateCACertificateParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
          ),
        ),
        'addThingsToThingGroupParams?': type(AddThingsToThingGroupParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
          ),
        ),
        'replaceDefaultPolicyVersionParams?': type(ReplaceDefaultPolicyVersionParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
          ),
        ),
        'enableIoTLoggingParams?': type(EnableIoTLoggingParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
          ),
        ),
        'publishFindingToSnsParams?': type(PublishFindingToSnsParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
          ),
        ),
      }).describe(
        'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata that can be used to manage the mitigation action.'),
    }),
  )
  .output(CreateMitigationActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMitigationactionsActionsActionName = os
  .route({
    method: 'DELETE',
    path: '/mitigationactions/actions/{actionName}',
    description:
      '<p>Deletes a defined mitigation action from your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteMitigationAction</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      actionName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DeleteMitigationActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMitigationactionsActionsActionName = os
  .route({
    method: 'PATCH',
    path: '/mitigationactions/actions/{actionName}',
    description:
      '<p>Updates the definition for the specified mitigation action.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateMitigationAction</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      actionName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'roleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the IAM role that is used to apply the mitigation action.'),
      'actionParams?': type({
        'updateDeviceCertificateParams?': type(UpdateDeviceCertificateParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
          ),
        ),
        'updateCACertificateParams?': type(UpdateCACertificateParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
          ),
        ),
        'addThingsToThingGroupParams?': type(AddThingsToThingGroupParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
          ),
        ),
        'replaceDefaultPolicyVersionParams?': type(ReplaceDefaultPolicyVersionParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
          ),
        ),
        'enableIoTLoggingParams?': type(EnableIoTLoggingParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
          ),
        ),
        'publishFindingToSnsParams?': type(PublishFindingToSnsParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
          ),
        ),
      }).describe(
        'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
      ),
    }),
  )
  .output(UpdateMitigationActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMitigationactionsActions = os
  .route({
    method: 'GET',
    path: '/mitigationactions/actions',
    description:
      '<p>Gets a list of all mitigation actions that match the specified filter criteria.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListMitigationActions</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'actionType?': type(
        "'UPDATE_DEVICE_CERTIFICATE' | 'UPDATE_CA_CERTIFICATE' | 'ADD_THINGS_TO_THING_GROUP' | 'REPLACE_DEFAULT_POLICY_VERSION' | 'ENABLE_IOT_LOGGING' | 'PUBLISH_FINDING_TO_SNS'",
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
  .output(ListMitigationActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
