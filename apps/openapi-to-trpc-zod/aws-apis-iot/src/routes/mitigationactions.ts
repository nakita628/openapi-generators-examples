import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    )
    .output(DescribeMitigationActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMitigationactionsActionsActionName: t.procedure
    .input(
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description: 'The ARN of the IAM role that is used to apply the mitigation action.',
          }),
        actionParams: z
          .object({
            updateDeviceCertificateParams: z
              .intersection(
                UpdateDeviceCertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  }),
              )
              .exactOptional(),
            updateCACertificateParams: z
              .intersection(
                UpdateCACertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  }),
              )
              .exactOptional(),
            addThingsToThingGroupParams: z
              .intersection(
                AddThingsToThingGroupParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  }),
              )
              .exactOptional(),
            replaceDefaultPolicyVersionParams: z
              .intersection(
                ReplaceDefaultPolicyVersionParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  }),
              )
              .exactOptional(),
            enableIoTLoggingParams: z
              .intersection(
                EnableIoTLoggingParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  }),
              )
              .exactOptional(),
            publishFindingToSnsParams: z
              .intersection(
                PublishFindingToSnsParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the mitigation action.' })
          .exactOptional(),
      }),
    )
    .output(CreateMitigationActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMitigationactionsActionsActionName: t.procedure
    .input(
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    )
    .output(DeleteMitigationActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMitigationactionsActionsActionName: t.procedure
    .input(
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description: 'The ARN of the IAM role that is used to apply the mitigation action.',
          })
          .exactOptional(),
        actionParams: z
          .object({
            updateDeviceCertificateParams: z
              .intersection(
                UpdateDeviceCertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  }),
              )
              .exactOptional(),
            updateCACertificateParams: z
              .intersection(
                UpdateCACertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  }),
              )
              .exactOptional(),
            addThingsToThingGroupParams: z
              .intersection(
                AddThingsToThingGroupParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  }),
              )
              .exactOptional(),
            replaceDefaultPolicyVersionParams: z
              .intersection(
                ReplaceDefaultPolicyVersionParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  }),
              )
              .exactOptional(),
            enableIoTLoggingParams: z
              .intersection(
                EnableIoTLoggingParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  }),
              )
              .exactOptional(),
            publishFindingToSnsParams: z
              .intersection(
                PublishFindingToSnsParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateMitigationActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMitigationactionsActions: t.procedure
    .input(
      z.object({
        actionType: z
          .enum([
            'UPDATE_DEVICE_CERTIFICATE',
            'UPDATE_CA_CERTIFICATE',
            'ADD_THINGS_TO_THING_GROUP',
            'REPLACE_DEFAULT_POLICY_VERSION',
            'ENABLE_IOT_LOGGING',
            'PUBLISH_FINDING_TO_SNS',
          ])
          .exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMitigationActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
