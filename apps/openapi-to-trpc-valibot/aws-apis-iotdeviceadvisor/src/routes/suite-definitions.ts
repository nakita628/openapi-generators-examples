import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const suiteDefinitionsRouter = t.router({
  getSuiteDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          nextToken: v.pipe(v.string(), v.maxCodePoints(2000)),
        }),
      ),
    )
    .output(ListSuiteDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuiteDefinitions: t.procedure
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
                v.pipe(
                  v.any(),
                  v.description('Verifies if the test suite is a long duration test.'),
                ),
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
                  v.description(
                    'Sets the MQTT protocol that is configured in the suite definition.',
                  ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuiteDefinitionsSuiteDefinitionId: t.procedure
    .input(
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteDefinitionVersion: v.optional(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
        ),
      }),
    )
    .output(GetSuiteDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuiteDefinitionsSuiteDefinitionId: t.procedure
    .input(
      v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
    )
    .output(DeleteSuiteDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSuiteDefinitionsSuiteDefinitionId: t.procedure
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
                v.pipe(
                  v.any(),
                  v.description('Verifies if the test suite is a long duration test.'),
                ),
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
                  v.description(
                    'Sets the MQTT protocol that is configured in the suite definition.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Gets the suite definition configuration.'),
        ),
      }),
    )
    .output(UpdateSuiteDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId: t.procedure
    .input(
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      }),
    )
    .output(GetSuiteRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport: t.procedure
    .input(
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      }),
    )
    .output(GetSuiteRunReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuiteDefinitionsSuiteDefinitionIdSuiteRuns: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop: t.procedure
    .input(
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      }),
    )
    .output(StopSuiteRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
