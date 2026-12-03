import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReportDefinitionSchema } from '../components'

const t = initTRPC.create()

export const ReportRouter = t.router({
  getReportACTPAYINSRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        EmployeeKey: z.string(),
        ActiveOn: z.iso.date().exactOptional(),
        FromDate: z.iso.date(),
        ToDate: z.iso.date().exactOptional(),
        Type: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportAOELIABILITYRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDPSMSGRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        FromDate: z.iso.date(),
        ToDate: z.iso.date().exactOptional(),
        MessageTypes: z.string().exactOptional(),
        MessageStatuses: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportEMPSUMRun: t.procedure
    .input(z.object({ EmployerKey: z.string(), ContextDate: z.iso.date() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportGRO2NETRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportHOLBALRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        HolidayYearEnd: z.iso.date(),
        EmployeeCodes: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportJOURNALRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        PayFrequency: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        LedgerTarget: z.string(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportLASTPAYDATERun: t.procedure
    .input(z.object({ EmployerKey: z.string(), EmployeeKey: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportNETPAYRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportNEXTPERIODRun: t.procedure
    .input(z.object({ EmployerKey: z.string(), PayScheduleKey: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP11SUMRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP32Run: t.procedure
    .input(z.object({ EmployerKey: z.string(), TaxYear: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP32SUMRun: t.procedure
    .input(z.object({ EmployerKey: z.string(), TaxYear: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP45Run: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        EmployeeKey: z.string(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP60Run: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        TaxYear: z.string(),
        EmployeeCodes: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAPDISRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        PaymentDate: z.iso.date().exactOptional(),
        PensionKey: z.string(),
        MessageFunctionCode: z.string(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPASSRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        PaymentDate: z.iso.date().exactOptional(),
        PensionKey: z.string(),
        MessageFunctionCode: z.string(),
        IntermediaryId: z.string(),
        DocumentId: z.string(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAYDASHBOARDRun: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        EmployeeCodes: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
        PaymentDate: z.iso.date().exactOptional(),
        PublicationDate: z.iso.date(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAYSLIP3Run: t.procedure
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        EmployeeCodes: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
        PaymentDate: z.iso.date().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPENLIABILITYRun: t.procedure
    .input(z.object({ EmployerKey: z.string(), TaxYear: z.string(), PensionKey: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportReportDefinitionId: t.procedure
    .input(z.object({ ReportDefinitionId: z.string() }))
    .output(ReportDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportReportDefinitionId: t.procedure
    .input(
      z.object({
        ReportDefinitionId: z.string(),
        ReportDefinition: z
          .object({
            Active: z
              .boolean()
              .meta({ description: "The report definitions' active" })
              .exactOptional(),
            Readonly: z
              .boolean()
              .meta({ description: "The report definitions' readonly" })
              .exactOptional(),
            ReportQuery: z
              .object({
                Encoding: z.string().meta({ description: "The querys' encoding" }).exactOptional(),
                ExcludeNullOrEmptyElements: z
                  .boolean()
                  .meta({ description: "The querys' exclude null or empty elements" })
                  .exactOptional(),
                Groups: z
                  .object({
                    Group: z
                      .array(
                        z.object({
                          '@GroupName': z
                            .string()
                            .meta({ description: "The entity groups' group name" })
                            .exactOptional(),
                          '@ItemName': z
                            .string()
                            .meta({ description: "The entity groups' item name" })
                            .exactOptional(),
                          '@LoopExpression': z
                            .string()
                            .meta({ description: "The entity groups' loop expression" })
                            .exactOptional(),
                          '@Predicate': z
                            .string()
                            .meta({ description: "The entity groups' predicate" })
                            .exactOptional(),
                          '@Selector': z
                            .string()
                            .meta({ description: "The entity groups' selector" })
                            .exactOptional(),
                          '@UniqueKeyVariable': z
                            .string()
                            .meta({ description: "The entity groups' unique key variable" })
                            .exactOptional(),
                          Condition: z
                            .array(
                              z.object({
                                '@ValueA': z
                                  .string()
                                  .meta({ description: "The compare condition bases' value a" })
                                  .exactOptional(),
                                '@ValueB': z
                                  .string()
                                  .meta({ description: "The compare condition bases' value b" })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: "The entity groups' conditions" })
                            .exactOptional(),
                          Filter: z
                            .array(
                              z.object({
                                '@IsOr': z
                                  .boolean()
                                  .meta({ description: "The filter bases' is or" })
                                  .exactOptional(),
                                '@Property': z
                                  .string()
                                  .meta({ description: "The filter bases' property" })
                                  .exactOptional(),
                                '@Value': z
                                  .string()
                                  .meta({ description: "The filter bases' value" })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: "The entity groups' filters" })
                            .exactOptional(),
                          Order: z
                            .array(
                              z.object({
                                '@Property': z
                                  .string()
                                  .meta({ description: "The order by bases' property" })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: "The entity groups' ordering" })
                            .exactOptional(),
                          Output: z
                            .array(
                              z.object({
                                '@MaxLength': z
                                  .string()
                                  .meta({ description: "The output bases' max length" })
                                  .exactOptional(),
                                '@Output': z
                                  .enum([
                                    'Element',
                                    'Attribute',
                                    'Variable',
                                    'VariableSum',
                                    'VariableAppend',
                                    'VariablePrepend',
                                    'ElementDatePart',
                                    'InnerText',
                                  ])
                                  .meta({ description: "The output bases' output" })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: "The entity groups' outputs" })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: "The querys' groups" })
                  .exactOptional(),
                RootNodeName: z
                  .string()
                  .meta({ description: "The querys' root node name" })
                  .exactOptional(),
                SuppressMetricAttributes: z
                  .boolean()
                  .meta({ description: "The querys' suppress metric attributes" })
                  .exactOptional(),
                Variables: z
                  .object({
                    Variable: z
                      .array(
                        z.object({
                          '@Name': z
                            .string()
                            .meta({ description: "The name value pairs' name" })
                            .exactOptional(),
                          '@Value': z
                            .string()
                            .meta({ description: "The name value pairs' value" })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: "The querys' variables" })
                  .exactOptional(),
              })
              .meta({ description: "The report definitions' report query" })
              .exactOptional(),
            SupportedTransforms: z
              .string()
              .meta({ description: "The report definitions' supported transforms" })
              .exactOptional(),
            Title: z
              .string()
              .meta({ description: "The report definitions' title" })
              .exactOptional(),
            Version: z
              .string()
              .meta({ description: "The report definitions' version" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ReportDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportReportDefinitionId: t.procedure
    .input(z.object({ ReportDefinitionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportReportDefinitionIdRun: t.procedure
    .input(z.object({ ReportDefinitionId: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
