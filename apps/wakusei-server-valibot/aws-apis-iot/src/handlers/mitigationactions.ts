import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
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
    v.object({
      actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)),
      roleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the IAM role that is used to apply the mitigation action.'),
      ),
      actionParams: v.pipe(
        v.partial(
          v.object({
            updateDeviceCertificateParams: v.intersect([
              UpdateDeviceCertificateParamsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                ),
              ),
            ]),
            updateCACertificateParams: v.intersect([
              UpdateCACertificateParamsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                ),
              ),
            ]),
            addThingsToThingGroupParams: v.intersect([
              AddThingsToThingGroupParamsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                ),
              ),
            ]),
            replaceDefaultPolicyVersionParams: v.intersect([
              ReplaceDefaultPolicyVersionParamsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                ),
              ),
            ]),
            enableIoTLoggingParams: v.intersect([
              EnableIoTLoggingParamsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                ),
              ),
            ]),
            publishFindingToSnsParams: v.intersect([
              PublishFindingToSnsParamsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('Metadata that can be used to manage the mitigation action.'),
        ),
      ),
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
    v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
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
    v.object({
      actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)),
      roleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the IAM role that is used to apply the mitigation action.'),
        ),
      ),
      actionParams: v.optional(
        v.pipe(
          v.partial(
            v.object({
              updateDeviceCertificateParams: v.intersect([
                UpdateDeviceCertificateParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  ),
                ),
              ]),
              updateCACertificateParams: v.intersect([
                UpdateCACertificateParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  ),
                ),
              ]),
              addThingsToThingGroupParams: v.intersect([
                AddThingsToThingGroupParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  ),
                ),
              ]),
              replaceDefaultPolicyVersionParams: v.intersect([
                ReplaceDefaultPolicyVersionParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  ),
                ),
              ]),
              enableIoTLoggingParams: v.intersect([
                EnableIoTLoggingParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  ),
                ),
              ]),
              publishFindingToSnsParams: v.intersect([
                PublishFindingToSnsParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          ),
        ),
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
    v.object({
      actionType: v.optional(
        v.picklist([
          'UPDATE_DEVICE_CERTIFICATE',
          'UPDATE_CA_CERTIFICATE',
          'ADD_THINGS_TO_THING_GROUP',
          'REPLACE_DEFAULT_POLICY_VERSION',
          'ENABLE_IOT_LOGGING',
          'PUBLISH_FINDING_TO_SNS',
        ]),
      ),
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
      nextToken: v.optional(v.string()),
    }),
  )
  .output(ListMitigationActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
