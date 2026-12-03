import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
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
    type({
      suiteDefinitionConfiguration: type({
        'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
          type('unknown').describe('Gets the suite definition name. This is a required parameter.'),
        ),
        'devices?': type(DeviceUnderTestListSchema).and(
          type('unknown').describe('Gets the devices configured.'),
        ),
        'intendedForQualification?': type(IntendedForQualificationBooleanSchema).and(
          type('unknown').describe('Gets the tests intended for qualification in a suite.'),
        ),
        'isLongDurationTest?': type(IsLongDurationTestBooleanSchema).and(
          type('unknown').describe('Verifies if the test suite is a long duration test.'),
        ),
        'rootGroup?': type(RootGroupSchema).and(
          type('unknown').describe('Gets the test suite root group. This is a required parameter.'),
        ),
        'devicePermissionRoleArn?': type(AmazonResourceNameSchema).and(
          type('unknown').describe('Gets the device permission ARN. This is a required parameter.'),
        ),
        'protocol?': type(ProtocolSchema).and(
          type('unknown').describe(
            'Sets the MQTT protocol that is configured in the suite definition.',
          ),
        ),
      }).describe('Gets the suite definition configuration.'),
      'tags?': type({ '[string]': String256Schema }).describe(
        'The tags to be attached to the suite definition.',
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
    type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'suiteDefinitionVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
    type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    }),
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
    type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      suiteDefinitionConfiguration: type({
        'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
          type('unknown').describe('Gets the suite definition name. This is a required parameter.'),
        ),
        'devices?': type(DeviceUnderTestListSchema).and(
          type('unknown').describe('Gets the devices configured.'),
        ),
        'intendedForQualification?': type(IntendedForQualificationBooleanSchema).and(
          type('unknown').describe('Gets the tests intended for qualification in a suite.'),
        ),
        'isLongDurationTest?': type(IsLongDurationTestBooleanSchema).and(
          type('unknown').describe('Verifies if the test suite is a long duration test.'),
        ),
        'rootGroup?': type(RootGroupSchema).and(
          type('unknown').describe('Gets the test suite root group. This is a required parameter.'),
        ),
        'devicePermissionRoleArn?': type(AmazonResourceNameSchema).and(
          type('unknown').describe('Gets the device permission ARN. This is a required parameter.'),
        ),
        'protocol?': type(ProtocolSchema).and(
          type('unknown').describe(
            'Sets the MQTT protocol that is configured in the suite definition.',
          ),
        ),
      }).describe('Gets the suite definition configuration.'),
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
    type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      suiteRunId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
    type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      suiteRunId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
    type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'suiteDefinitionVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Suite definition version of the test suite.'),
      suiteRunConfiguration: type({
        'primaryDevice?': type(DeviceUnderTestSchema).and(
          type('unknown').describe(
            'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
          ),
        ),
        'selectedTestList?': type(SelectedTestListSchema).and(
          type('unknown').describe('Sets test case list.'),
        ),
        'parallelRun?': type(ParallelRunSchema).and(
          type('unknown').describe('TRUE if multiple test suites run in parallel.'),
        ),
      }).describe('Gets suite run configuration.'),
      'tags?': type({ '[string]': String256Schema }).describe(
        'The tags to be attached to the suite run.',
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
    type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      suiteRunId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    }),
  )
  .output(StopSuiteRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
