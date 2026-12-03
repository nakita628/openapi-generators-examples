import * as z from 'zod'

export const UUIDSchema = z.string().min(12).max(36)

export type UUIDSchema = z.infer<typeof UUIDSchema>

export const AmazonResourceNameSchema = z.string().min(20).max(2048)

export type AmazonResourceNameSchema = z.infer<typeof AmazonResourceNameSchema>

export const SuiteDefinitionNameSchema = z.string().min(1).max(256)

export type SuiteDefinitionNameSchema = z.infer<typeof SuiteDefinitionNameSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const CreateSuiteDefinitionResponseSchema = z.object({
  suiteDefinitionId: z
    .intersection(UUIDSchema, z.any().meta({ description: 'The UUID of the test suite created.' }))
    .exactOptional(),
  suiteDefinitionArn: z
    .intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the test suite.' }),
    )
    .exactOptional(),
  suiteDefinitionName: z
    .intersection(
      SuiteDefinitionNameSchema,
      z
        .any()
        .meta({
          description: 'The suite definition name of the test suite. This is a required parameter.',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when the test suite was created.' }),
    )
    .exactOptional(),
})

export type CreateSuiteDefinitionResponseSchema = z.infer<
  typeof CreateSuiteDefinitionResponseSchema
>

export const DeviceUnderTestSchema = z
  .object({
    thingArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'Lists devices thing ARN.' }),
      )
      .exactOptional(),
    certificateArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'Lists devices certificate ARN.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information of a test device. A thing ARN or a certificate ARN is required.',
  })

export type DeviceUnderTestSchema = z.infer<typeof DeviceUnderTestSchema>

export const DeviceUnderTestListSchema = z.array(DeviceUnderTestSchema).min(0).max(2)

export type DeviceUnderTestListSchema = z.infer<typeof DeviceUnderTestListSchema>

export const IntendedForQualificationBooleanSchema = z.boolean()

export type IntendedForQualificationBooleanSchema = z.infer<
  typeof IntendedForQualificationBooleanSchema
>

export const IsLongDurationTestBooleanSchema = z.boolean()

export type IsLongDurationTestBooleanSchema = z.infer<typeof IsLongDurationTestBooleanSchema>

export const RootGroupSchema = z.string().min(1).max(2048)

export type RootGroupSchema = z.infer<typeof RootGroupSchema>

export const ProtocolSchema = z.enum(['MqttV3_1_1', 'MqttV5'])

export type ProtocolSchema = z.infer<typeof ProtocolSchema>

export const String256Schema = z.string().min(1).max(256)

export type String256Schema = z.infer<typeof String256Schema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const DeleteSuiteDefinitionResponseSchema = z.object({})

export type DeleteSuiteDefinitionResponseSchema = z.infer<
  typeof DeleteSuiteDefinitionResponseSchema
>

export const EndpointSchema = z.string().min(45).max(75)

export type EndpointSchema = z.infer<typeof EndpointSchema>

export const GetEndpointResponseSchema = z.object({
  endpoint: z
    .intersection(
      EndpointSchema,
      z.any().meta({ description: 'The response of an Device Advisor endpoint.' }),
    )
    .exactOptional(),
})

export type GetEndpointResponseSchema = z.infer<typeof GetEndpointResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const SuiteDefinitionVersionSchema = z.string().min(2).max(255)

export type SuiteDefinitionVersionSchema = z.infer<typeof SuiteDefinitionVersionSchema>

export const SuiteDefinitionConfigurationSchema = z
  .object({
    suiteDefinitionName: z.intersection(
      SuiteDefinitionNameSchema,
      z
        .any()
        .meta({ description: 'Gets the suite definition name. This is a required parameter.' }),
    ),
    devices: z
      .intersection(
        DeviceUnderTestListSchema,
        z.any().meta({ description: 'Gets the devices configured.' }),
      )
      .exactOptional(),
    intendedForQualification: z
      .intersection(
        IntendedForQualificationBooleanSchema,
        z.any().meta({ description: 'Gets the tests intended for qualification in a suite.' }),
      )
      .exactOptional(),
    isLongDurationTest: z
      .intersection(
        IsLongDurationTestBooleanSchema,
        z.any().meta({ description: 'Verifies if the test suite is a long duration test.' }),
      )
      .exactOptional(),
    rootGroup: z.intersection(
      RootGroupSchema,
      z
        .any()
        .meta({ description: 'Gets the test suite root group. This is a required parameter.' }),
    ),
    devicePermissionRoleArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({ description: 'Gets the device permission ARN. This is a required parameter.' }),
    ),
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
  .meta({ description: 'Gets the suite definition configuration.' })

export type SuiteDefinitionConfigurationSchema = z.infer<typeof SuiteDefinitionConfigurationSchema>

export const TagMapSchema = z.record(z.string(), String256Schema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const GetSuiteDefinitionResponseSchema = z.object({
  suiteDefinitionId: z
    .intersection(
      UUIDSchema,
      z.any().meta({ description: 'Suite definition ID of the suite definition.' }),
    )
    .exactOptional(),
  suiteDefinitionArn: z
    .intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The ARN of the suite definition.' }),
    )
    .exactOptional(),
  suiteDefinitionVersion: z
    .intersection(
      SuiteDefinitionVersionSchema,
      z.any().meta({ description: 'Suite definition version of the suite definition.' }),
    )
    .exactOptional(),
  latestVersion: z
    .intersection(
      SuiteDefinitionVersionSchema,
      z.any().meta({ description: 'Latest suite definition version of the suite definition.' }),
    )
    .exactOptional(),
  suiteDefinitionConfiguration: z
    .intersection(
      SuiteDefinitionConfigurationSchema,
      z.any().meta({ description: 'Suite configuration of the suite definition.' }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'Date (in Unix epoch time) when the suite definition was created.' }),
    )
    .exactOptional(),
  lastModifiedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'Date (in Unix epoch time) when the suite definition was last modified.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'Tags attached to the suite definition.' }),
    )
    .exactOptional(),
})

export type GetSuiteDefinitionResponseSchema = z.infer<typeof GetSuiteDefinitionResponseSchema>

export const SelectedTestListSchema = z.array(UUIDSchema).min(0).max(100)

export type SelectedTestListSchema = z.infer<typeof SelectedTestListSchema>

export const ParallelRunSchema = z.boolean()

export type ParallelRunSchema = z.infer<typeof ParallelRunSchema>

export const SuiteRunConfigurationSchema = z
  .object({
    primaryDevice: z.intersection(
      DeviceUnderTestSchema,
      z
        .any()
        .meta({
          description:
            'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
        }),
    ),
    selectedTestList: z
      .intersection(SelectedTestListSchema, z.any().meta({ description: 'Sets test case list.' }))
      .exactOptional(),
    parallelRun: z
      .intersection(
        ParallelRunSchema,
        z.any().meta({ description: 'TRUE if multiple test suites run in parallel.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Gets suite run configuration.' })

export type SuiteRunConfigurationSchema = z.infer<typeof SuiteRunConfigurationSchema>

export const GroupNameSchema = z.string()

export type GroupNameSchema = z.infer<typeof GroupNameSchema>

export const TestCaseDefinitionNameSchema = z.string()

export type TestCaseDefinitionNameSchema = z.infer<typeof TestCaseDefinitionNameSchema>

export const StatusSchema = z.enum([
  'PASS',
  'FAIL',
  'CANCELED',
  'PENDING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
  'PASS_WITH_WARNINGS',
  'ERROR',
])

export type StatusSchema = z.infer<typeof StatusSchema>

export const LogUrlSchema = z.string()

export type LogUrlSchema = z.infer<typeof LogUrlSchema>

export const WarningsSchema = z.string()

export type WarningsSchema = z.infer<typeof WarningsSchema>

export const FailureSchema = z.string()

export type FailureSchema = z.infer<typeof FailureSchema>

export const TestCaseScenarioIdSchema = z.string()

export type TestCaseScenarioIdSchema = z.infer<typeof TestCaseScenarioIdSchema>

export const TestCaseScenarioTypeSchema = z.enum(['Advanced', 'Basic'])

export type TestCaseScenarioTypeSchema = z.infer<typeof TestCaseScenarioTypeSchema>

export const TestCaseScenarioStatusSchema = z.enum([
  'PASS',
  'FAIL',
  'CANCELED',
  'PENDING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
  'PASS_WITH_WARNINGS',
  'ERROR',
])

export type TestCaseScenarioStatusSchema = z.infer<typeof TestCaseScenarioStatusSchema>

export const SystemMessageSchema = z.string()

export type SystemMessageSchema = z.infer<typeof SystemMessageSchema>

export const TestCaseScenarioSchema = z
  .object({
    testCaseScenarioId: z
      .intersection(
        TestCaseScenarioIdSchema,
        z.any().meta({ description: 'Provides test case scenario ID.' }),
      )
      .exactOptional(),
    testCaseScenarioType: z
      .intersection(
        TestCaseScenarioTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Provides test case scenario type. Type is one of the following:</p> <ul> <li> <p>Advanced</p> </li> <li> <p>Basic</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        TestCaseScenarioStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Provides the test case scenario status. Status is one of the following:</p> <ul> <li> <p> <code>PASS</code>: Test passed.</p> </li> <li> <p> <code>FAIL</code>: Test failed.</p> </li> <li> <p> <code>PENDING</code>: Test has not started running but is scheduled.</p> </li> <li> <p> <code>RUNNING</code>: Test is running.</p> </li> <li> <p> <code>STOPPING</code>: Test is performing cleanup steps. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>STOPPED</code> Test is stopped. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>PASS_WITH_WARNINGS</code>: Test passed with warnings.</p> </li> <li> <p> <code>ERORR</code>: Test faced an error when running due to an internal issue.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    failure: z
      .intersection(
        FailureSchema,
        z.any().meta({ description: 'Provides test case scenario failure result.' }),
      )
      .exactOptional(),
    systemMessage: z
      .intersection(SystemMessageSchema, z.any().meta({ description: ' ' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides test case scenario.' })

export type TestCaseScenarioSchema = z.infer<typeof TestCaseScenarioSchema>

export const TestCaseScenariosListSchema = z.array(TestCaseScenarioSchema)

export type TestCaseScenariosListSchema = z.infer<typeof TestCaseScenariosListSchema>

export const TestCaseRunSchema = z
  .object({
    testCaseRunId: z
      .intersection(UUIDSchema, z.any().meta({ description: 'Provides the test case run ID.' }))
      .exactOptional(),
    testCaseDefinitionId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'Provides the test case run definition ID.' }),
      )
      .exactOptional(),
    testCaseDefinitionName: z
      .intersection(
        TestCaseDefinitionNameSchema,
        z.any().meta({ description: 'Provides the test case run definition name.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Provides the test case run status. Status is one of the following:</p> <ul> <li> <p> <code>PASS</code>: Test passed.</p> </li> <li> <p> <code>FAIL</code>: Test failed.</p> </li> <li> <p> <code>PENDING</code>: Test has not started running but is scheduled.</p> </li> <li> <p> <code>RUNNING</code>: Test is running.</p> </li> <li> <p> <code>STOPPING</code>: Test is performing cleanup steps. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>STOPPED</code> Test is stopped. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>PASS_WITH_WARNINGS</code>: Test passed with warnings.</p> </li> <li> <p> <code>ERORR</code>: Test faced an error when running due to an internal issue.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Provides test case run start time.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Provides test case run end time.' }),
      )
      .exactOptional(),
    logUrl: z
      .intersection(LogUrlSchema, z.any().meta({ description: 'Provides test case run log URL.' }))
      .exactOptional(),
    warnings: z
      .intersection(
        WarningsSchema,
        z.any().meta({ description: 'Provides test case run warnings.' }),
      )
      .exactOptional(),
    failure: z
      .intersection(
        FailureSchema,
        z.any().meta({ description: 'Provides test case run failure result.' }),
      )
      .exactOptional(),
    testScenarios: z
      .intersection(
        TestCaseScenariosListSchema,
        z.any().meta({ description: ' Provides the test scenarios for the test case run. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the test case run.' })

export type TestCaseRunSchema = z.infer<typeof TestCaseRunSchema>

export const TestCaseRunsSchema = z
  .array(TestCaseRunSchema)
  .meta({ description: 'Tests under each group result.' })

export type TestCaseRunsSchema = z.infer<typeof TestCaseRunsSchema>

export const GroupResultSchema = z
  .object({
    groupId: z
      .intersection(UUIDSchema, z.any().meta({ description: 'Group result ID.' }))
      .exactOptional(),
    groupName: z
      .intersection(GroupNameSchema, z.any().meta({ description: 'Group Result Name.' }))
      .exactOptional(),
    tests: z
      .intersection(TestCaseRunsSchema, z.any().meta({ description: 'Tests under Group Result.' }))
      .exactOptional(),
  })
  .meta({ description: 'Show Group Result.' })

export type GroupResultSchema = z.infer<typeof GroupResultSchema>

export const GroupResultListSchema = z
  .array(GroupResultSchema)
  .meta({ description: 'Group Result list.' })

export type GroupResultListSchema = z.infer<typeof GroupResultListSchema>

export const TestResultSchema = z
  .object({
    groups: z
      .intersection(
        GroupResultListSchema,
        z.any().meta({ description: 'Show each group of test results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Show each group result.' })

export type TestResultSchema = z.infer<typeof TestResultSchema>

export const SuiteRunStatusSchema = z.enum([
  'PASS',
  'FAIL',
  'CANCELED',
  'PENDING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
  'PASS_WITH_WARNINGS',
  'ERROR',
])

export type SuiteRunStatusSchema = z.infer<typeof SuiteRunStatusSchema>

export const ErrorReasonSchema = z.string()

export type ErrorReasonSchema = z.infer<typeof ErrorReasonSchema>

export const GetSuiteRunResponseSchema = z.object({
  suiteDefinitionId: z
    .intersection(
      UUIDSchema,
      z.any().meta({ description: 'Suite definition ID for the test suite run.' }),
    )
    .exactOptional(),
  suiteDefinitionVersion: z
    .intersection(
      SuiteDefinitionVersionSchema,
      z.any().meta({ description: 'Suite definition version for the test suite run.' }),
    )
    .exactOptional(),
  suiteRunId: z
    .intersection(UUIDSchema, z.any().meta({ description: 'Suite run ID for the test suite run.' }))
    .exactOptional(),
  suiteRunArn: z
    .intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The ARN of the suite run.' }),
    )
    .exactOptional(),
  suiteRunConfiguration: z
    .intersection(
      SuiteRunConfigurationSchema,
      z.any().meta({ description: 'Suite run configuration for the test suite run.' }),
    )
    .exactOptional(),
  testResult: z
    .intersection(
      TestResultSchema,
      z.any().meta({ description: 'Test results for the test suite run.' }),
    )
    .exactOptional(),
  startTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Date (in Unix epoch time) when the test suite run started.' }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Date (in Unix epoch time) when the test suite run ended.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      SuiteRunStatusSchema,
      z.any().meta({ description: 'Status for the test suite run.' }),
    )
    .exactOptional(),
  errorReason: z
    .intersection(
      ErrorReasonSchema,
      z.any().meta({ description: 'Error reason for any test suite run failure.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags attached to the suite run.' }),
    )
    .exactOptional(),
})

export type GetSuiteRunResponseSchema = z.infer<typeof GetSuiteRunResponseSchema>

export const QualificationReportDownloadUrlSchema = z.string()

export type QualificationReportDownloadUrlSchema = z.infer<
  typeof QualificationReportDownloadUrlSchema
>

export const GetSuiteRunReportResponseSchema = z.object({
  qualificationReportDownloadUrl: z
    .intersection(
      QualificationReportDownloadUrlSchema,
      z.any().meta({ description: 'Download URL of the qualification report.' }),
    )
    .exactOptional(),
})

export type GetSuiteRunReportResponseSchema = z.infer<typeof GetSuiteRunReportResponseSchema>

export const SuiteDefinitionInformationSchema = z
  .object({
    suiteDefinitionId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'Suite definition ID of the test suite.' }),
      )
      .exactOptional(),
    suiteDefinitionName: z
      .intersection(
        SuiteDefinitionNameSchema,
        z.any().meta({ description: 'Suite name of the test suite.' }),
      )
      .exactOptional(),
    defaultDevices: z
      .intersection(
        DeviceUnderTestListSchema,
        z
          .any()
          .meta({ description: 'Specifies the devices that are under test for the test suite.' }),
      )
      .exactOptional(),
    intendedForQualification: z
      .intersection(
        IntendedForQualificationBooleanSchema,
        z.any().meta({ description: 'Specifies if the test suite is intended for qualification.' }),
      )
      .exactOptional(),
    isLongDurationTest: z
      .intersection(
        IsLongDurationTestBooleanSchema,
        z.any().meta({ description: 'Verifies if the test suite is a long duration test.' }),
      )
      .exactOptional(),
    protocol: z
      .intersection(
        ProtocolSchema,
        z
          .any()
          .meta({
            description: 'Gets the MQTT protocol that is configured in the suite definition.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Date (in Unix epoch time) when the test suite was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the suite definition.' })

export type SuiteDefinitionInformationSchema = z.infer<typeof SuiteDefinitionInformationSchema>

export const SuiteDefinitionInformationListSchema = z.array(SuiteDefinitionInformationSchema)

export type SuiteDefinitionInformationListSchema = z.infer<
  typeof SuiteDefinitionInformationListSchema
>

export const TokenSchema = z.string().max(2000)

export type TokenSchema = z.infer<typeof TokenSchema>

export const ListSuiteDefinitionsResponseSchema = z.object({
  suiteDefinitionInformationList: z
    .intersection(
      SuiteDefinitionInformationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that provide summaries of information about the suite definitions in the list.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A token used to get the next set of results.' }),
    )
    .exactOptional(),
})

export type ListSuiteDefinitionsResponseSchema = z.infer<typeof ListSuiteDefinitionsResponseSchema>

export const SuiteRunResultCountSchema = z.int().min(0).max(500)

export type SuiteRunResultCountSchema = z.infer<typeof SuiteRunResultCountSchema>

export const SuiteRunInformationSchema = z
  .object({
    suiteDefinitionId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'Suite definition ID of the suite run.' }),
      )
      .exactOptional(),
    suiteDefinitionVersion: z
      .intersection(
        SuiteDefinitionVersionSchema,
        z.any().meta({ description: 'Suite definition version of the suite run.' }),
      )
      .exactOptional(),
    suiteDefinitionName: z
      .intersection(
        SuiteDefinitionNameSchema,
        z.any().meta({ description: 'Suite definition name of the suite run.' }),
      )
      .exactOptional(),
    suiteRunId: z
      .intersection(UUIDSchema, z.any().meta({ description: 'Suite run ID of the suite run.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Date (in Unix epoch time) when the suite run was created.' }),
      )
      .exactOptional(),
    startedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Date (in Unix epoch time) when the suite run was started.' }),
      )
      .exactOptional(),
    endAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Date (in Unix epoch time) when the suite run ended.' }),
      )
      .exactOptional(),
    status: z
      .intersection(SuiteRunStatusSchema, z.any().meta({ description: 'Status of the suite run.' }))
      .exactOptional(),
    passed: z
      .intersection(
        SuiteRunResultCountSchema,
        z.any().meta({ description: 'Number of test cases that passed in the suite run.' }),
      )
      .exactOptional(),
    failed: z
      .intersection(
        SuiteRunResultCountSchema,
        z.any().meta({ description: 'Number of test cases that failed in the suite run.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about the suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SuiteRunInformation</a> action.</p>',
  })

export type SuiteRunInformationSchema = z.infer<typeof SuiteRunInformationSchema>

export const SuiteRunsListSchema = z.array(SuiteRunInformationSchema)

export type SuiteRunsListSchema = z.infer<typeof SuiteRunsListSchema>

export const ListSuiteRunsResponseSchema = z.object({
  suiteRunsList: z
    .intersection(
      SuiteRunsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that provide summaries of information about the suite runs in the list.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A token to retrieve the next set of results.' }),
    )
    .exactOptional(),
})

export type ListSuiteRunsResponseSchema = z.infer<typeof ListSuiteRunsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags attached to the IoT Device Advisor resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const StartSuiteRunResponseSchema = z.object({
  suiteRunId: z
    .intersection(
      UUIDSchema,
      z.any().meta({ description: 'Suite Run ID of the started suite run.' }),
    )
    .exactOptional(),
  suiteRunArn: z
    .intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the started suite run.' }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'Starts a Device Advisor test suite run based on suite create time.',
        }),
    )
    .exactOptional(),
  endpoint: z
    .intersection(
      EndpointSchema,
      z.any().meta({ description: 'The response of an Device Advisor test endpoint.' }),
    )
    .exactOptional(),
})

export type StartSuiteRunResponseSchema = z.infer<typeof StartSuiteRunResponseSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const StopSuiteRunResponseSchema = z.object({})

export type StopSuiteRunResponseSchema = z.infer<typeof StopSuiteRunResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const String128Schema = z.string().min(1).max(128)

export type String128Schema = z.infer<typeof String128Schema>

export const UpdateSuiteDefinitionResponseSchema = z.object({
  suiteDefinitionId: z
    .intersection(
      UUIDSchema,
      z.any().meta({ description: 'Suite definition ID of the updated test suite.' }),
    )
    .exactOptional(),
  suiteDefinitionArn: z
    .intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the updated test suite.' }),
    )
    .exactOptional(),
  suiteDefinitionName: z
    .intersection(
      SuiteDefinitionNameSchema,
      z
        .any()
        .meta({ description: 'Updates the suite definition name. This is a required parameter.' }),
    )
    .exactOptional(),
  suiteDefinitionVersion: z
    .intersection(
      SuiteDefinitionVersionSchema,
      z.any().meta({ description: 'Suite definition version of the updated test suite.' }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Timestamp of when the test suite was created.' }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Timestamp of when the test suite was updated.' }),
    )
    .exactOptional(),
})

export type UpdateSuiteDefinitionResponseSchema = z.infer<
  typeof UpdateSuiteDefinitionResponseSchema
>

export const CreateSuiteDefinitionRequestSchema = z.object({
  suiteDefinitionConfiguration: z.intersection(
    SuiteDefinitionConfigurationSchema,
    z
      .any()
      .meta({
        description: 'Creates a Device Advisor test suite with suite definition configuration.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags to be attached to the suite definition.' }),
    )
    .exactOptional(),
})

export type CreateSuiteDefinitionRequestSchema = z.infer<typeof CreateSuiteDefinitionRequestSchema>

export const DeleteSuiteDefinitionRequestSchema = z.object({})

export type DeleteSuiteDefinitionRequestSchema = z.infer<typeof DeleteSuiteDefinitionRequestSchema>

export const GetEndpointRequestSchema = z.object({})

export type GetEndpointRequestSchema = z.infer<typeof GetEndpointRequestSchema>

export const GetSuiteDefinitionRequestSchema = z.object({})

export type GetSuiteDefinitionRequestSchema = z.infer<typeof GetSuiteDefinitionRequestSchema>

export const GetSuiteRunReportRequestSchema = z.object({})

export type GetSuiteRunReportRequestSchema = z.infer<typeof GetSuiteRunReportRequestSchema>

export const GetSuiteRunRequestSchema = z.object({})

export type GetSuiteRunRequestSchema = z.infer<typeof GetSuiteRunRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListSuiteDefinitionsRequestSchema = z.object({})

export type ListSuiteDefinitionsRequestSchema = z.infer<typeof ListSuiteDefinitionsRequestSchema>

export const ListSuiteRunsRequestSchema = z.object({})

export type ListSuiteRunsRequestSchema = z.infer<typeof ListSuiteRunsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartSuiteRunRequestSchema = z.object({
  suiteDefinitionVersion: z
    .intersection(
      SuiteDefinitionVersionSchema,
      z.any().meta({ description: 'Suite definition version of the test suite.' }),
    )
    .exactOptional(),
  suiteRunConfiguration: z.intersection(
    SuiteRunConfigurationSchema,
    z.any().meta({ description: 'Suite run configuration.' }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags to be attached to the suite run.' }),
    )
    .exactOptional(),
})

export type StartSuiteRunRequestSchema = z.infer<typeof StartSuiteRunRequestSchema>

export const StopSuiteRunRequestSchema = z.object({})

export type StopSuiteRunRequestSchema = z.infer<typeof StopSuiteRunRequestSchema>

export const TagKeyListSchema = z.array(String128Schema).min(0).max(50)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'The tags to be attached to the IoT Device Advisor resource.' }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateSuiteDefinitionRequestSchema = z.object({
  suiteDefinitionConfiguration: z.intersection(
    SuiteDefinitionConfigurationSchema,
    z
      .any()
      .meta({
        description: 'Updates a Device Advisor test suite with suite definition configuration.',
      }),
  ),
})

export type UpdateSuiteDefinitionRequestSchema = z.infer<typeof UpdateSuiteDefinitionRequestSchema>
