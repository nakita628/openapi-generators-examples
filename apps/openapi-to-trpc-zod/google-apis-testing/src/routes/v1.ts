import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CancelTestMatrixResponseSchema,
  ClientInfoSchema,
  EnvironmentMatrixSchema,
  GetApkDetailsResponseSchema,
  ResultStorageSchema,
  TestEnvironmentCatalogSchema,
  TestExecutionSchema,
  TestMatrixSchema,
  TestSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ApplicationDetailServiceGetApkDetails: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        gcsPath: z
          .string()
          .meta({
            description:
              'A path to a file in Google Cloud Storage. Example: gs://build-app-1414623860166/app%40debug-unaligned.apk These paths are expected to be url encoded (percent encoding)',
          })
          .exactOptional(),
      }),
    )
    .output(GetApkDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdTestMatrices: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        requestId: z.string().exactOptional(),
        clientInfo: ClientInfoSchema.meta({
          description: 'Information about the client which invoked the test.',
        }).exactOptional(),
        environmentMatrix: EnvironmentMatrixSchema.meta({
          description: 'Required. The devices the tests are being executed on.',
        }).exactOptional(),
        failFast: z
          .boolean()
          .meta({
            description:
              'If true, only a single attempt at most will be made to run each execution/shard in the matrix. Flaky test attempts are not affected. Normally, 2 or more attempts are made if a potential infrastructure issue is detected. This feature is for latency sensitive workloads. The incidence of execution failures may be significantly greater for fail-fast matrices and support is more limited because of that expectation.',
          })
          .exactOptional(),
        flakyTestAttempts: z
          .int32()
          .meta({
            description:
              'The number of times a TestExecution should be re-attempted if one or more of its test cases fail for any reason. The maximum number of reruns allowed is 10. Default is 0, which implies no reruns.',
          })
          .exactOptional(),
        invalidMatrixDetails: z
          .enum([
            'INVALID_MATRIX_DETAILS_UNSPECIFIED',
            'DETAILS_UNAVAILABLE',
            'MALFORMED_APK',
            'MALFORMED_TEST_APK',
            'NO_MANIFEST',
            'NO_PACKAGE_NAME',
            'INVALID_PACKAGE_NAME',
            'TEST_SAME_AS_APP',
            'NO_INSTRUMENTATION',
            'NO_SIGNATURE',
            'INSTRUMENTATION_ORCHESTRATOR_INCOMPATIBLE',
            'NO_TEST_RUNNER_CLASS',
            'NO_LAUNCHER_ACTIVITY',
            'FORBIDDEN_PERMISSIONS',
            'INVALID_ROBO_DIRECTIVES',
            'INVALID_RESOURCE_NAME',
            'INVALID_DIRECTIVE_ACTION',
            'TEST_LOOP_INTENT_FILTER_NOT_FOUND',
            'SCENARIO_LABEL_NOT_DECLARED',
            'SCENARIO_LABEL_MALFORMED',
            'SCENARIO_NOT_DECLARED',
            'DEVICE_ADMIN_RECEIVER',
            'MALFORMED_XC_TEST_ZIP',
            'BUILT_FOR_IOS_SIMULATOR',
            'NO_TESTS_IN_XC_TEST_ZIP',
            'USE_DESTINATION_ARTIFACTS',
            'TEST_NOT_APP_HOSTED',
            'PLIST_CANNOT_BE_PARSED',
            'TEST_ONLY_APK',
            'MALFORMED_IPA',
            'MISSING_URL_SCHEME',
            'MALFORMED_APP_BUNDLE',
            'NO_CODE_APK',
            'INVALID_INPUT_APK',
            'INVALID_APK_PREVIEW_SDK',
            'MATRIX_TOO_LARGE',
            'TEST_QUOTA_EXCEEDED',
            'SERVICE_NOT_ACTIVATED',
            'UNKNOWN_PERMISSION_ERROR',
          ])
          .meta({
            description:
              'Output only. Describes why the matrix is considered invalid. Only useful for matrices in the INVALID state.',
          })
          .exactOptional(),
        outcomeSummary: z
          .enum(['OUTCOME_SUMMARY_UNSPECIFIED', 'SUCCESS', 'FAILURE', 'INCONCLUSIVE', 'SKIPPED'])
          .meta({
            description:
              'Output Only. The overall outcome of the test. Only set when the test matrix state is FINISHED.',
          })
          .exactOptional(),
        resultStorage: ResultStorageSchema.meta({
          description: 'Required. Where the results for the matrix are written.',
        }).exactOptional(),
        state: z
          .enum([
            'TEST_STATE_UNSPECIFIED',
            'VALIDATING',
            'PENDING',
            'RUNNING',
            'FINISHED',
            'ERROR',
            'UNSUPPORTED_ENVIRONMENT',
            'INCOMPATIBLE_ENVIRONMENT',
            'INCOMPATIBLE_ARCHITECTURE',
            'CANCELLED',
            'INVALID',
          ])
          .meta({ description: 'Output only. Indicates the current progress of the test matrix.' })
          .exactOptional(),
        testExecutions: z
          .array(TestExecutionSchema)
          .meta({
            description:
              'Output only. The list of test executions that the service creates for this matrix.',
          })
          .exactOptional(),
        testMatrixId: z
          .string()
          .meta({ description: 'Output only. Unique id set by the service.' })
          .exactOptional(),
        testSpecification: TestSpecificationSchema.meta({
          description: 'Required. How to run the test.',
        }).exactOptional(),
        timestamp: z
          .string()
          .meta({ description: 'Output only. The time this test matrix was initially created.' })
          .exactOptional(),
      }),
    )
    .output(TestMatrixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdTestMatricesTestMatrixId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        testMatrixId: z.string(),
      }),
    )
    .output(TestMatrixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdTestMatricesTestMatrixIdCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        testMatrixId: z.string(),
      }),
    )
    .output(CancelTestMatrixResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TestEnvironmentCatalogEnvironmentType: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        environmentType: z.enum([
          'ENVIRONMENT_TYPE_UNSPECIFIED',
          'ANDROID',
          'IOS',
          'NETWORK_CONFIGURATION',
          'PROVIDED_SOFTWARE',
          'DEVICE_IP_BLOCKS',
        ]),
        projectId: z.string().exactOptional(),
      }),
    )
    .output(TestEnvironmentCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
