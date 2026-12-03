import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AmazonResourceNameSchema,
  CreateSuiteDefinitionResponseSchema,
  DeleteSuiteDefinitionResponseSchema,
  DeviceUnderTestListSchema,
  DeviceUnderTestSchema,
  GetEndpointResponseSchema,
  GetSuiteDefinitionResponseSchema,
  GetSuiteRunReportResponseSchema,
  GetSuiteRunResponseSchema,
  IntendedForQualificationBooleanSchema,
  IsLongDurationTestBooleanSchema,
  ListSuiteDefinitionsResponseSchema,
  ListSuiteRunsResponseSchema,
  ListTagsForResourceResponseSchema,
  ParallelRunSchema,
  ProtocolSchema,
  RootGroupSchema,
  SelectedTestListSchema,
  StartSuiteRunResponseSchema,
  StopSuiteRunResponseSchema,
  String128Schema,
  String256Schema,
  SuiteDefinitionNameSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
  UpdateSuiteDefinitionResponseSchema,
} from './components'

export const contract = {
  getSuiteDefinitions: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().max(2000).exactOptional(),
      }),
    )
    .output(ListSuiteDefinitionsResponseSchema),
  postSuiteDefinitions: oc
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
                z
                  .any()
                  .meta({ description: 'Verifies if the test suite is a long duration test.' }),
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
                    description:
                      'Sets the MQTT protocol that is configured in the suite definition.',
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
    .output(CreateSuiteDefinitionResponseSchema),
  getSuiteDefinitionsSuiteDefinitionId: oc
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
    .output(GetSuiteDefinitionResponseSchema),
  deleteSuiteDefinitionsSuiteDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/suiteDefinitions/{suiteDefinitionId}',
      description:
        '<p>Deletes a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteSuiteDefinition</a> action.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ suiteDefinitionId: z.string().min(12).max(36) }))
    .output(DeleteSuiteDefinitionResponseSchema),
  patchSuiteDefinitionsSuiteDefinitionId: oc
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
                z
                  .any()
                  .meta({ description: 'Verifies if the test suite is a long duration test.' }),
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
                    description:
                      'Sets the MQTT protocol that is configured in the suite definition.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Gets the suite definition configuration.' }),
      }),
    )
    .output(UpdateSuiteDefinitionResponseSchema),
  getEndpoint: oc
    .route({
      method: 'GET',
      path: '/endpoint',
      description: 'Gets information about an Device Advisor endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        thingArn: z.string().min(20).max(2048).exactOptional(),
        certificateArn: z.string().min(20).max(2048).exactOptional(),
      }),
    )
    .output(GetEndpointResponseSchema),
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId: oc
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
    .output(GetSuiteRunResponseSchema),
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport: oc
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
    .output(GetSuiteRunReportResponseSchema),
  getSuiteRuns: oc
    .route({
      method: 'GET',
      path: '/suiteRuns',
      description:
        '<p>Lists runs of the specified Device Advisor test suite. You can list all runs of the test suite, or the runs of a specific version of the test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSuiteRuns</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        suiteDefinitionId: z.string().min(12).max(36).exactOptional(),
        suiteDefinitionVersion: z.string().min(2).max(255).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().max(2000).exactOptional(),
      }),
    )
    .output(ListSuiteRunsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description:
        '<p>Lists the tags attached to an IoT Device Advisor resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTagsForResource</a> action.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string().min(20).max(2048) }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        '<p>Adds to and modifies existing tags of an IoT Device Advisor resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TagResource</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(20).max(2048),
        tags: z
          .record(z.string(), String256Schema)
          .meta({ description: 'The tags to be attached to the IoT Device Advisor resource.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  postSuiteDefinitionsSuiteDefinitionIdSuiteRuns: oc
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
    .output(StartSuiteRunResponseSchema),
  postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop: oc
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
    .output(StopSuiteRunResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        '<p>Removes tags from an IoT Device Advisor resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UntagResource</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(20).max(2048),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(String128Schema).min(0).max(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
