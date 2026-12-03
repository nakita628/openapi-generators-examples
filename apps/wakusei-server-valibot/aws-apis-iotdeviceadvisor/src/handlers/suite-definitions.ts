import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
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
    v.object({
      suiteDefinitionConfiguration: v.pipe(
        v.partial(
          v.object({
            suiteDefinitionName: v.intersect([
              SuiteDefinitionNameSchema,
              v.pipe(
                v.any(),
                v.description('Gets the suite definition name. This is a required parameter.'),
              ),
            ]),
            devices: v.intersect([
              DeviceUnderTestListSchema,
              v.pipe(v.any(), v.description('Gets the devices configured.')),
            ]),
            intendedForQualification: v.intersect([
              IntendedForQualificationBooleanSchema,
              v.pipe(
                v.any(),
                v.description('Gets the tests intended for qualification in a suite.'),
              ),
            ]),
            isLongDurationTest: v.intersect([
              IsLongDurationTestBooleanSchema,
              v.pipe(v.any(), v.description('Verifies if the test suite is a long duration test.')),
            ]),
            rootGroup: v.intersect([
              RootGroupSchema,
              v.pipe(
                v.any(),
                v.description('Gets the test suite root group. This is a required parameter.'),
              ),
            ]),
            devicePermissionRoleArn: v.intersect([
              AmazonResourceNameSchema,
              v.pipe(
                v.any(),
                v.description('Gets the device permission ARN. This is a required parameter.'),
              ),
            ]),
            protocol: v.intersect([
              ProtocolSchema,
              v.pipe(
                v.any(),
                v.description('Sets the MQTT protocol that is configured in the suite definition.'),
              ),
            ]),
          }),
        ),
        v.description('Gets the suite definition configuration.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), String256Schema),
          v.description('The tags to be attached to the suite definition.'),
        ),
      ),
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
    v.object({
      suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      suiteDefinitionVersion: v.optional(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
      ),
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
  .input(
    v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
  )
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
    v.object({
      suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      suiteDefinitionConfiguration: v.pipe(
        v.partial(
          v.object({
            suiteDefinitionName: v.intersect([
              SuiteDefinitionNameSchema,
              v.pipe(
                v.any(),
                v.description('Gets the suite definition name. This is a required parameter.'),
              ),
            ]),
            devices: v.intersect([
              DeviceUnderTestListSchema,
              v.pipe(v.any(), v.description('Gets the devices configured.')),
            ]),
            intendedForQualification: v.intersect([
              IntendedForQualificationBooleanSchema,
              v.pipe(
                v.any(),
                v.description('Gets the tests intended for qualification in a suite.'),
              ),
            ]),
            isLongDurationTest: v.intersect([
              IsLongDurationTestBooleanSchema,
              v.pipe(v.any(), v.description('Verifies if the test suite is a long duration test.')),
            ]),
            rootGroup: v.intersect([
              RootGroupSchema,
              v.pipe(
                v.any(),
                v.description('Gets the test suite root group. This is a required parameter.'),
              ),
            ]),
            devicePermissionRoleArn: v.intersect([
              AmazonResourceNameSchema,
              v.pipe(
                v.any(),
                v.description('Gets the device permission ARN. This is a required parameter.'),
              ),
            ]),
            protocol: v.intersect([
              ProtocolSchema,
              v.pipe(
                v.any(),
                v.description('Sets the MQTT protocol that is configured in the suite definition.'),
              ),
            ]),
          }),
        ),
        v.description('Gets the suite definition configuration.'),
      ),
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
    v.object({
      suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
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
    v.object({
      suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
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
    v.object({
      suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      suiteDefinitionVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
          v.description('Suite definition version of the test suite.'),
        ),
      ),
      suiteRunConfiguration: v.pipe(
        v.partial(
          v.object({
            primaryDevice: v.intersect([
              DeviceUnderTestSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
                ),
              ),
            ]),
            selectedTestList: v.intersect([
              SelectedTestListSchema,
              v.pipe(v.any(), v.description('Sets test case list.')),
            ]),
            parallelRun: v.intersect([
              ParallelRunSchema,
              v.pipe(v.any(), v.description('TRUE if multiple test suites run in parallel.')),
            ]),
          }),
        ),
        v.description('Gets suite run configuration.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), String256Schema),
          v.description('The tags to be attached to the suite run.'),
        ),
      ),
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
    v.object({
      suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
    }),
  )
  .output(StopSuiteRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
