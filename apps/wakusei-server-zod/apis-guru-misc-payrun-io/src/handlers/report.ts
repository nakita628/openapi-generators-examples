import { os } from '@orpc/server'
import * as z from 'zod'
import { ReportDefinitionSchema } from '../components'

export const getReportACTPAYINSRun = os
  .route({
    method: 'GET',
    path: '/Report/ACTPAYINS/run',
    tags: ['Reports'],
    summary: 'Runs the active pay instructions report',
    description:
      'Returns the result of the executed active pay instructions report for the given query parameters',
    successDescription: 'The result of the active pay instructions report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportAOELIABILITYRun = os
  .route({
    method: 'GET',
    path: '/Report/AOELIABILITY/run',
    tags: ['Reports'],
    summary: 'Runs the AOE liability report',
    description:
      'Returns the result of the executed AOE liability report for the given query parameters',
    successDescription: 'The result of the AOE liability report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportDPSMSGRun = os
  .route({
    method: 'GET',
    path: '/Report/DPSMSG/run',
    tags: ['Reports'],
    summary: 'Runs the DPS message report',
    description:
      'Returns the result of the executed DPS message report for the given query parameters',
    successDescription: 'The result of the DPS message report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportEMPSUMRun = os
  .route({
    method: 'GET',
    path: '/Report/EMPSUM/run',
    tags: ['Reports'],
    summary: 'Runs the employer summary report',
    description: 'Returns the result of the employer summary report for the given query parameters',
    successDescription: 'The result of the employer summary report execution',
  })
  .input(z.object({ EmployerKey: z.string(), ContextDate: z.iso.date() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportGRO2NETRun = os
  .route({
    method: 'GET',
    path: '/Report/GRO2NET/run',
    tags: ['Reports'],
    summary: 'Runs the gross to net report',
    description:
      'Returns the result of the executed gross to net report for the given query parameters',
    successDescription: 'The result of the gross to net report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportHOLBALRun = os
  .route({
    method: 'GET',
    path: '/Report/HOLBAL/run',
    tags: ['Reports'],
    summary: 'Runs the holiday balance report',
    description:
      'Returns the result of the executed holiday balance report for the given query parameters',
    successDescription: 'The result of the holiday balance report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportJOURNALRun = os
  .route({
    method: 'GET',
    path: '/Report/JOURNAL/run',
    tags: ['Reports'],
    summary: 'Runs the journal report',
    description: 'Returns the result of the journal report for the given query parameters',
    successDescription: 'The result of the journal report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportLASTPAYDATERun = os
  .route({
    method: 'GET',
    path: '/Report/LASTPAYDATE/run',
    tags: ['Reports'],
    summary: 'Runs the last pay date report',
    description:
      'Returns the result of the executed last pay date report for the given query parameters',
    successDescription: 'The result of the last pay date report execution',
  })
  .input(z.object({ EmployerKey: z.string(), EmployeeKey: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportNETPAYRun = os
  .route({
    method: 'GET',
    path: '/Report/NETPAY/run',
    tags: ['Reports'],
    summary: 'Runs the net pay report',
    description: 'Returns the result of the executed net pay report for the given query parameters',
    successDescription: 'The result of the net pay report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportNEXTPERIODRun = os
  .route({
    method: 'GET',
    path: '/Report/NEXTPERIOD/run',
    tags: ['Reports'],
    summary: 'Runs the next pay period report',
    description:
      'Returns the result of the executed next pay period report for the given query parameters',
    successDescription: 'The result of the next pay period report execution',
  })
  .input(z.object({ EmployerKey: z.string(), PayScheduleKey: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportP11SUMRun = os
  .route({
    method: 'GET',
    path: '/Report/P11SUM/run',
    tags: ['Reports'],
    summary: 'Runs the P11 summary report',
    description:
      'Returns the result of the executed P11 summary report for the given query parameters',
    successDescription: 'The result of the P11 report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportP32Run = os
  .route({
    method: 'GET',
    path: '/Report/P32/run',
    tags: ['Reports'],
    summary: 'Runs the P32 report',
    description: 'Returns the result of the executed P32 report for the given query parameters',
    successDescription: 'The result of the P32 report execution',
  })
  .input(z.object({ EmployerKey: z.string(), TaxYear: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportP32SUMRun = os
  .route({
    method: 'GET',
    path: '/Report/P32SUM/run',
    tags: ['Reports'],
    summary: 'Runs the P32 summary report',
    description:
      'Returns the result of the executed P32 summary report for the given query parameters',
    successDescription: 'The result of the P32 summary report execution',
  })
  .input(z.object({ EmployerKey: z.string(), TaxYear: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportP45Run = os
  .route({
    method: 'GET',
    path: '/Report/P45/run',
    tags: ['Reports'],
    summary: 'Runs the P45 report',
    description: 'Returns the result of the executed P45 report for the given query parameters',
    successDescription: 'The result of the P45 report execution',
  })
  .input(
    z.object({
      EmployerKey: z.string(),
      EmployeeKey: z.string(),
      TransformDefinitionKey: z.string().exactOptional(),
    }),
  )
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportP60Run = os
  .route({
    method: 'GET',
    path: '/Report/P60/run',
    tags: ['Reports'],
    summary: 'Runs the P60 report',
    description: 'Returns the result of the executed P60 report for the given query parameters',
    successDescription: 'The result of the P60 report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPAPDISRun = os
  .route({
    method: 'GET',
    path: '/Report/PAPDIS/run',
    tags: ['Reports'],
    summary: 'Runs the PAPDIS report',
    description:
      'Returns the result of the executed PAPDIS report. PAPDIS is a free and open data interface standard designed to allow payroll and middleware software developers to create a file that can be used by pension providers to exchange data. http://www.papdis.org/',
    successDescription: 'The result of the PAPDIS report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPASSRun = os
  .route({
    method: 'GET',
    path: '/Report/PASS/run',
    tags: ['Reports'],
    summary: 'Runs the PASS report',
    description:
      'Returns the result of the executed PASS report. PASS stands for Payroll and Systemsync. PASS 1.1 is an extension of the PAPDIS V1.1 schema. https://pensionsynckb.systemsyncsolutions.com/display/PKB/PASS+1.1',
    successDescription: 'The result of the PASS report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPAYDASHBOARDRun = os
  .route({
    method: 'GET',
    path: '/Report/PAYDASHBOARD/run',
    tags: ['Reports'],
    summary: 'Runs the Pay Dashboard payslips report',
    description:
      'Returns the result of the executed Pay Dashboard payslip report for the given query parameters. See https://api.paydashboard.com for details. For compatability should be returned as JSON with TransformDefinitionKey=Json-Clean.',
    successDescription: 'The result of the Pay Dashboard payslip report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPAYSLIP3Run = os
  .route({
    method: 'GET',
    path: '/Report/PAYSLIP3/run',
    tags: ['Reports'],
    summary: 'Runs the verbose payslip report',
    description:
      'Returns the result of the executed verbose payslip report for the given query parameters',
    successDescription: 'The result of the verbose payslip report execution',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPENLIABILITYRun = os
  .route({
    method: 'GET',
    path: '/Report/PENLIABILITY/run',
    tags: ['Reports'],
    summary: 'Runs the pension liability report',
    description:
      'Returns the result of the executed pension liability report for the given query parameters',
    successDescription: 'The result of the pension liability report execution',
  })
  .input(z.object({ EmployerKey: z.string(), TaxYear: z.string(), PensionKey: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportReportDefinitionId = os
  .route({
    method: 'GET',
    path: '/Report/{ReportDefinitionId}',
    tags: ['Reports'],
    summary: 'Get the report definition',
    description: 'Returns the specified report definition from the authroised application',
    successDescription: 'The report definition object.',
  })
  .input(z.object({ ReportDefinitionId: z.string() }))
  .output(ReportDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReportReportDefinitionId = os
  .route({
    method: 'PUT',
    path: '/Report/{ReportDefinitionId}',
    tags: ['Reports'],
    summary: 'Updates a report definition',
    description: 'Updates the existing specified report definition object',
    successDescription: 'The report definition object.',
  })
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
          Title: z.string().meta({ description: "The report definitions' title" }).exactOptional(),
          Version: z
            .string()
            .meta({ description: "The report definitions' version" })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(ReportDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportReportDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/Report/{ReportDefinitionId}',
    tags: ['Reports'],
    summary: 'Deletes a report definition',
    description: 'Delete the specified report definition',
    successStatus: 204,
  })
  .input(z.object({ ReportDefinitionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportReportDefinitionIdRun = os
  .route({
    method: 'GET',
    path: '/Report/{ReportDefinitionId}/run',
    tags: ['Reports'],
    summary: 'Runs the specified report definition',
    description: 'Returns the result of the executed report definition',
    successDescription: 'The result of the report execution',
  })
  .input(z.object({ ReportDefinitionId: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
