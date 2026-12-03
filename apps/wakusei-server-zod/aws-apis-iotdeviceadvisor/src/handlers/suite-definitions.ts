import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AmazonResourceNameSchema,
  CreateSuiteDefinitionResponseSchema,
  DeleteSuiteDefinitionResponseSchema,
  DeviceUnderTestListSchema,
  DeviceUnderTestSchema,
  GetSuiteDefinitionResponseSchema,
  GetSuiteRunReportResponseSchema,
  GetSuiteRunResponseSchema,
  IntendedForQualificationBooleanSchema,
  IsLongDurationTestBooleanSchema,
  ListSuiteDefinitionsResponseSchema,
  ParallelRunSchema,
  ProtocolSchema,
  RootGroupSchema,
  SelectedTestListSchema,
  StartSuiteRunResponseSchema,
  StopSuiteRunResponseSchema,
  String256Schema,
  SuiteDefinitionNameSchema,
  UpdateSuiteDefinitionResponseSchema,
} from '../components'

export const getSuiteDefinitions = os
  .route({
    method: 'GET',
    path: '/suiteDefinitions',
    description:
      '<p>Lists the Device Advisor test suites you have created.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSuiteDefinitions</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      nextToken: z.string().max(2000).exactOptional(),
    }),
  )
  .output(ListSuiteDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuiteDefinitions = os
  .route({
    method: 'POST',
    path: '/suiteDefinitions',
    description:
      '<p>Creates a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateSuiteDefinition</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      suiteDefinitionConfiguration: z
        .object({
          suiteDefinitionName: z
            .intersection(
              SuiteDefinitionNameSchema,
              z
                .any()
                .meta({
                  description: 'Gets the suite definition name. This is a required parameter.',
                }),
            )
            .exactOptional(),
          devices: z
            .intersection(
              DeviceUnderTestListSchema,
              z.any().meta({ description: 'Gets the devices configured.' }),
            )
            .exactOptional(),
          intendedForQualification: z
            .intersection(
              IntendedForQualificationBooleanSchema,
              z
                .any()
                .meta({ description: 'Gets the tests intended for qualification in a suite.' }),
            )
            .exactOptional(),
          isLongDurationTest: z
            .intersection(
              IsLongDurationTestBooleanSchema,
              z.any().meta({ description: 'Verifies if the test suite is a long duration test.' }),
            )
            .exactOptional(),
          rootGroup: z
            .intersection(
              RootGroupSchema,
              z
                .any()
                .meta({
                  description: 'Gets the test suite root group. This is a required parameter.',
                }),
            )
            .exactOptional(),
          devicePermissionRoleArn: z
            .intersection(
              AmazonResourceNameSchema,
              z
                .any()
                .meta({
                  description: 'Gets the device permission ARN. This is a required parameter.',
                }),
            )
            .exactOptional(),
          protocol: z
            .intersection(
              ProtocolSchema,
              z
                .any()
                .meta({
                  description: 'Sets the MQTT protocol that is configured in the suite definition.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Gets the suite definition configuration.' }),
      tags: z
        .record(z.string(), String256Schema)
        .meta({ description: 'The tags to be attached to the suite definition.' })
        .exactOptional(),
    }),
  )
  .output(CreateSuiteDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuiteDefinitionsSuiteDefinitionId = os
  .route({
    method: 'GET',
    path: '/suiteDefinitions/{suiteDefinitionId}',
    description:
      '<p>Gets information about a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetSuiteDefinition</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      suiteDefinitionId: z.string().min(12).max(36),
      suiteDefinitionVersion: z.string().min(2).max(255).exactOptional(),
    }),
  )
  .output(GetSuiteDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuiteDefinitionsSuiteDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/suiteDefinitions/{suiteDefinitionId}',
    description:
      '<p>Deletes a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteSuiteDefinition</a> action.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ suiteDefinitionId: z.string().min(12).max(36) }))
  .output(DeleteSuiteDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSuiteDefinitionsSuiteDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/suiteDefinitions/{suiteDefinitionId}',
    description:
      '<p>Updates a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateSuiteDefinition</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      suiteDefinitionId: z.string().min(12).max(36),
      suiteDefinitionConfiguration: z
        .object({
          suiteDefinitionName: z
            .intersection(
              SuiteDefinitionNameSchema,
              z
                .any()
                .meta({
                  description: 'Gets the suite definition name. This is a required parameter.',
                }),
            )
            .exactOptional(),
          devices: z
            .intersection(
              DeviceUnderTestListSchema,
              z.any().meta({ description: 'Gets the devices configured.' }),
            )
            .exactOptional(),
          intendedForQualification: z
            .intersection(
              IntendedForQualificationBooleanSchema,
              z
                .any()
                .meta({ description: 'Gets the tests intended for qualification in a suite.' }),
            )
            .exactOptional(),
          isLongDurationTest: z
            .intersection(
              IsLongDurationTestBooleanSchema,
              z.any().meta({ description: 'Verifies if the test suite is a long duration test.' }),
            )
            .exactOptional(),
          rootGroup: z
            .intersection(
              RootGroupSchema,
              z
                .any()
                .meta({
                  description: 'Gets the test suite root group. This is a required parameter.',
                }),
            )
            .exactOptional(),
          devicePermissionRoleArn: z
            .intersection(
              AmazonResourceNameSchema,
              z
                .any()
                .meta({
                  description: 'Gets the device permission ARN. This is a required parameter.',
                }),
            )
            .exactOptional(),
          protocol: z
            .intersection(
              ProtocolSchema,
              z
                .any()
                .meta({
                  description: 'Sets the MQTT protocol that is configured in the suite definition.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Gets the suite definition configuration.' }),
    }),
  )
  .output(UpdateSuiteDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId = os
  .route({
    method: 'GET',
    path: '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}',
    description:
      '<p>Gets information about a Device Advisor test suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetSuiteRun</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      suiteDefinitionId: z.string().min(12).max(36),
      suiteRunId: z.string().min(12).max(36),
    }),
  )
  .output(GetSuiteRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport = os
  .route({
    method: 'GET',
    path: '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/report',
    description:
      '<p>Gets a report download link for a successful Device Advisor qualifying test suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetSuiteRunReport</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      suiteDefinitionId: z.string().min(12).max(36),
      suiteRunId: z.string().min(12).max(36),
    }),
  )
  .output(GetSuiteRunReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuiteDefinitionsSuiteDefinitionIdSuiteRuns = os
  .route({
    method: 'POST',
    path: '/suiteDefinitions/{suiteDefinitionId}/suiteRuns',
    description:
      '<p>Starts a Device Advisor test suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartSuiteRun</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      suiteDefinitionId: z.string().min(12).max(36),
      suiteDefinitionVersion: z
        .string()
        .min(2)
        .max(255)
        .meta({ description: 'Suite definition version of the test suite.' })
        .exactOptional(),
      suiteRunConfiguration: z
        .object({
          primaryDevice: z
            .intersection(
              DeviceUnderTestSchema,
              z
                .any()
                .meta({
                  description:
                    'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
                }),
            )
            .exactOptional(),
          selectedTestList: z
            .intersection(
              SelectedTestListSchema,
              z.any().meta({ description: 'Sets test case list.' }),
            )
            .exactOptional(),
          parallelRun: z
            .intersection(
              ParallelRunSchema,
              z.any().meta({ description: 'TRUE if multiple test suites run in parallel.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Gets suite run configuration.' }),
      tags: z
        .record(z.string(), String256Schema)
        .meta({ description: 'The tags to be attached to the suite run.' })
        .exactOptional(),
    }),
  )
  .output(StartSuiteRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop = os
  .route({
    method: 'POST',
    path: '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/stop',
    description:
      '<p>Stops a Device Advisor test suite run that is currently running.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StopSuiteRun</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      suiteDefinitionId: z.string().min(12).max(36),
      suiteRunId: z.string().min(12).max(36),
    }),
  )
  .output(StopSuiteRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
