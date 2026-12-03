import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const mitigationactionsRouter = t.router({
  getMitigationactionsActionsActionName: t.procedure
    .input(
      v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
    )
    .output(DescribeMitigationActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMitigationactionsActionsActionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMitigationactionsActionsActionName: t.procedure
    .input(
      v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
    )
    .output(DeleteMitigationActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMitigationactionsActionsActionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMitigationactionsActions: t.procedure
    .input(
      v.partial(
        v.object({
          actionType: v.picklist([
            'UPDATE_DEVICE_CERTIFICATE',
            'UPDATE_CA_CERTIFICATE',
            'ADD_THINGS_TO_THING_GROUP',
            'REPLACE_DEFAULT_POLICY_VERSION',
            'ENABLE_IOT_LOGGING',
            'PUBLISH_FINDING_TO_SNS',
          ]),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListMitigationActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
