import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          gcsPath: v.pipe(
            v.string(),
            v.description(
              'A path to a file in Google Cloud Storage. Example: gs://build-app-1414623860166/app%40debug-unaligned.apk These paths are expected to be url encoded (percent encoding)',
            ),
          ),
        }),
      ),
    )
    .output(GetApkDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdTestMatrices: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        requestId: v.optional(v.string()),
        clientInfo: v.optional(
          v.pipe(
            ClientInfoSchema,
            v.description('Information about the client which invoked the test.'),
          ),
        ),
        environmentMatrix: v.optional(
          v.pipe(
            EnvironmentMatrixSchema,
            v.description('Required. The devices the tests are being executed on.'),
          ),
        ),
        failFast: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, only a single attempt at most will be made to run each execution/shard in the matrix. Flaky test attempts are not affected. Normally, 2 or more attempts are made if a potential infrastructure issue is detected. This feature is for latency sensitive workloads. The incidence of execution failures may be significantly greater for fail-fast matrices and support is more limited because of that expectation.',
            ),
          ),
        ),
        flakyTestAttempts: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of times a TestExecution should be re-attempted if one or more of its test cases fail for any reason. The maximum number of reruns allowed is 10. Default is 0, which implies no reruns.',
            ),
          ),
        ),
        invalidMatrixDetails: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Output only. Describes why the matrix is considered invalid. Only useful for matrices in the INVALID state.',
            ),
          ),
        ),
        outcomeSummary: v.optional(
          v.pipe(
            v.picklist([
              'OUTCOME_SUMMARY_UNSPECIFIED',
              'SUCCESS',
              'FAILURE',
              'INCONCLUSIVE',
              'SKIPPED',
            ]),
            v.description(
              'Output Only. The overall outcome of the test. Only set when the test matrix state is FINISHED.',
            ),
          ),
        ),
        resultStorage: v.optional(
          v.pipe(
            ResultStorageSchema,
            v.description('Required. Where the results for the matrix are written.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Output only. Indicates the current progress of the test matrix.'),
          ),
        ),
        testExecutions: v.optional(
          v.pipe(
            v.array(TestExecutionSchema),
            v.description(
              'Output only. The list of test executions that the service creates for this matrix.',
            ),
          ),
        ),
        testMatrixId: v.optional(
          v.pipe(v.string(), v.description('Output only. Unique id set by the service.')),
        ),
        testSpecification: v.optional(
          v.pipe(TestSpecificationSchema, v.description('Required. How to run the test.')),
        ),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this test matrix was initially created.'),
          ),
        ),
      }),
    )
    .output(TestMatrixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdTestMatricesTestMatrixId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        testMatrixId: v.string(),
      }),
    )
    .output(TestMatrixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdTestMatricesTestMatrixIdCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        testMatrixId: v.string(),
      }),
    )
    .output(CancelTestMatrixResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TestEnvironmentCatalogEnvironmentType: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        environmentType: v.picklist([
          'ENVIRONMENT_TYPE_UNSPECIFIED',
          'ANDROID',
          'IOS',
          'NETWORK_CONFIGURATION',
          'PROVIDED_SOFTWARE',
          'DEVICE_IP_BLOCKS',
        ]),
        projectId: v.optional(v.string()),
      }),
    )
    .output(TestEnvironmentCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
