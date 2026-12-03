import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const suiteDefinitionsRouter = t.router({
  getSuiteDefinitions: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().max(2000).exactOptional(),
      }),
    )
    .output(ListSuiteDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuiteDefinitions: t.procedure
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
    .output(CreateSuiteDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuiteDefinitionsSuiteDefinitionId: t.procedure
    .input(
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteDefinitionVersion: z.string().min(2).max(255).exactOptional(),
      }),
    )
    .output(GetSuiteDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuiteDefinitionsSuiteDefinitionId: t.procedure
    .input(z.object({ suiteDefinitionId: z.string().min(12).max(36) }))
    .output(DeleteSuiteDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSuiteDefinitionsSuiteDefinitionId: t.procedure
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
    .output(UpdateSuiteDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId: t.procedure
    .input(
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteRunId: z.string().min(12).max(36),
      }),
    )
    .output(GetSuiteRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport: t.procedure
    .input(
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteRunId: z.string().min(12).max(36),
      }),
    )
    .output(GetSuiteRunReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuiteDefinitionsSuiteDefinitionIdSuiteRuns: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop: t.procedure
    .input(
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteRunId: z.string().min(12).max(36),
      }),
    )
    .output(StopSuiteRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
