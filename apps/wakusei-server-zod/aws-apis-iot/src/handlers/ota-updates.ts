import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AwsJobAbortCriteriaListSchema,
  AwsJobExponentialRolloutRateSchema,
  AwsJobTimeoutInProgressTimeoutInMinutesSchema,
  CreateOTAUpdateResponseSchema,
  DeleteOTAUpdateResponseSchema,
  ExpiresInSecondsSchema,
  GetOTAUpdateResponseSchema,
  ListOTAUpdatesResponseSchema,
  MaximumPerMinuteSchema,
  OTAUpdateFileSchema,
  ProtocolSchema,
  TagSchema,
  TargetSchema,
  ValueSchema,
} from '../components'

export const getOtaUpdatesOtaUpdateId = os
  .route({
    method: 'GET',
    path: '/otaUpdates/{otaUpdateId}',
    description:
      '<p>Gets an OTA update.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetOTAUpdate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      otaUpdateId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
    }),
  )
  .output(GetOTAUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOtaUpdatesOtaUpdateId = os
  .route({
    method: 'POST',
    path: '/otaUpdates/{otaUpdateId}',
    description:
      '<p>Creates an IoT OTA update on a target group of things or groups.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateOTAUpdate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      otaUpdateId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
      description: z
        .string()
        .regex(/[^\p{C}]+/u)
        .max(2028)
        .meta({ description: 'The description of the OTA update.' })
        .exactOptional(),
      targets: z
        .array(TargetSchema)
        .min(1)
        .meta({ description: 'The devices targeted to receive OTA updates.' }),
      protocols: z
        .array(ProtocolSchema)
        .min(1)
        .max(2)
        .meta({
          description:
            'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
        })
        .exactOptional(),
      targetSelection: z
        .enum(['CONTINUOUS', 'SNAPSHOT'])
        .meta({
          description:
            'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
        })
        .exactOptional(),
      awsJobExecutionsRolloutConfig: z
        .object({
          maximumPerMinute: z
            .intersection(
              MaximumPerMinuteSchema,
              z
                .any()
                .meta({
                  description:
                    'The maximum number of OTA update job executions started per minute.',
                }),
            )
            .exactOptional(),
          exponentialRate: z
            .intersection(
              AwsJobExponentialRolloutRateSchema,
              z
                .any()
                .meta({
                  description:
                    'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Configuration for the rollout of OTA updates.' })
        .exactOptional(),
      awsJobPresignedUrlConfig: z
        .object({
          expiresInSec: z
            .intersection(
              ExpiresInSecondsSchema,
              z
                .any()
                .meta({
                  description:
                    'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
        })
        .exactOptional(),
      awsJobAbortConfig: z
        .object({
          abortCriteriaList: z
            .intersection(
              AwsJobAbortCriteriaListSchema,
              z
                .any()
                .meta({
                  description: 'The list of criteria that determine when and how to abort the job.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The criteria that determine when and how a job abort takes place.' })
        .exactOptional(),
      awsJobTimeoutConfig: z
        .object({
          inProgressTimeoutInMinutes: z
            .intersection(
              AwsJobTimeoutInProgressTimeoutInMinutesSchema,
              z
                .any()
                .meta({
                  description:
                    "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
        })
        .exactOptional(),
      files: z
        .array(OTAUpdateFileSchema)
        .min(1)
        .meta({ description: 'The files to be streamed by the OTA update.' }),
      roleArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description:
            'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
        }),
      additionalParameters: z
        .record(z.string(), ValueSchema)
        .meta({
          description: 'A list of additional OTA update parameters which are name-value pairs.',
        })
        .exactOptional(),
      tags: z
        .array(TagSchema)
        .meta({ description: 'Metadata which can be used to manage updates.' })
        .exactOptional(),
    }),
  )
  .output(CreateOTAUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOtaUpdatesOtaUpdateId = os
  .route({
    method: 'DELETE',
    path: '/otaUpdates/{otaUpdateId}',
    description:
      '<p>Delete an OTA update.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteOTAUpdate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      otaUpdateId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
      deleteStream: z.stringbool().exactOptional(),
      forceDeleteAWSJob: z.stringbool().exactOptional(),
    }),
  )
  .output(DeleteOTAUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOtaUpdates = os
  .route({
    method: 'GET',
    path: '/otaUpdates',
    description:
      '<p>Lists OTA updates.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListOTAUpdates</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      otaUpdateStatus: z
        .enum([
          'CREATE_PENDING',
          'CREATE_IN_PROGRESS',
          'CREATE_COMPLETE',
          'CREATE_FAILED',
          'DELETE_IN_PROGRESS',
          'DELETE_FAILED',
        ])
        .exactOptional(),
    }),
  )
  .output(ListOTAUpdatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
