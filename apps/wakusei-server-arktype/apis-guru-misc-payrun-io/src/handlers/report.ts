import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      EmployerKey: type('string'),
      EmployeeKey: type('string'),
      'ActiveOn?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      FromDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ToDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'Type?': type('string'),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      PayScheduleKey: type('string'),
      TaxYear: type('string'),
      'TaxPeriod?': type('string'),
      'TransformDefinitionKey?': type('string'),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      FromDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ToDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'MessageTypes?': type('string'),
      'MessageStatuses?': type('string'),
      'StartIndex?': type('string'),
      'MaxIndex?': type('string'),
    }),
  )
  .output(type('File'))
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
  .input(
    type({
      EmployerKey: type('string'),
      ContextDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      PayScheduleKey: type('string'),
      TaxYear: type('string'),
      'TaxPeriod?': type('string'),
      'StartIndex?': type('string'),
      'MaxIndex?': type('string'),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      HolidayYearEnd: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'EmployeeCodes?': type('string'),
      'StartIndex?': type('string'),
      'MaxIndex?': type('string'),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      PayFrequency: type('string'),
      TaxYear: type('string'),
      'TaxPeriod?': type('string'),
      LedgerTarget: type('string'),
    }),
  )
  .output(type('File'))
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
  .input(type({ EmployerKey: type('string'), EmployeeKey: type('string') }))
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      PayScheduleKey: type('string'),
      TaxYear: type('string'),
      'TaxPeriod?': type('string'),
      'StartIndex?': type('string'),
      'MaxIndex?': type('string'),
    }),
  )
  .output(type('File'))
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
  .input(type({ EmployerKey: type('string'), PayScheduleKey: type('string') }))
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      PayScheduleKey: type('string'),
      TaxYear: type('string'),
      'StartIndex?': type('string'),
      'MaxIndex?': type('string'),
    }),
  )
  .output(type('File'))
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
  .input(type({ EmployerKey: type('string'), TaxYear: type('string') }))
  .output(type('File'))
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
  .input(type({ EmployerKey: type('string'), TaxYear: type('string') }))
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      EmployeeKey: type('string'),
      'TransformDefinitionKey?': type('string'),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      TaxYear: type('string'),
      'EmployeeCodes?': type('string'),
      'TransformDefinitionKey?': type('string'),
      'StartIndex?': type('string'),
      'MaxIndex?': type('string'),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      PayScheduleKey: type('string'),
      TaxYear: type('string'),
      'PaymentDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      PensionKey: type('string'),
      MessageFunctionCode: type('string'),
      'TransformDefinitionKey?': type('string'),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      PayScheduleKey: type('string'),
      TaxYear: type('string'),
      'PaymentDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      PensionKey: type('string'),
      MessageFunctionCode: type('string'),
      IntermediaryId: type('string'),
      DocumentId: type('string'),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      PayScheduleKey: type('string'),
      TaxYear: type('string'),
      'EmployeeCodes?': type('string'),
      'TransformDefinitionKey?': type('string'),
      'StartIndex?': type('string'),
      'MaxIndex?': type('string'),
      'PaymentDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      PublicationDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(type('File'))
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
    type({
      EmployerKey: type('string'),
      PayScheduleKey: type('string'),
      TaxYear: type('string'),
      'EmployeeCodes?': type('string'),
      'TransformDefinitionKey?': type('string'),
      'StartIndex?': type('string'),
      'MaxIndex?': type('string'),
      'PaymentDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(type('File'))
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
  .input(type({ EmployerKey: type('string'), TaxYear: type('string'), PensionKey: type('string') }))
  .output(type('File'))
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
  .input(type({ ReportDefinitionId: type('string') }))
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
    type({
      ReportDefinitionId: type('string'),
      'ReportDefinition?': type({
        'Active?': type('boolean').describe("The report definitions' active"),
        'Readonly?': type('boolean').describe("The report definitions' readonly"),
        'ReportQuery?': type({
          'Encoding?': type('string').describe("The querys' encoding"),
          'ExcludeNullOrEmptyElements?': type('boolean').describe(
            "The querys' exclude null or empty elements",
          ),
          'Groups?': type({
            'Group?': type(
              type({
                '@GroupName?': type('string').describe("The entity groups' group name"),
                '@ItemName?': type('string').describe("The entity groups' item name"),
                '@LoopExpression?': type('string').describe("The entity groups' loop expression"),
                '@Predicate?': type('string').describe("The entity groups' predicate"),
                '@Selector?': type('string').describe("The entity groups' selector"),
                '@UniqueKeyVariable?': type('string').describe(
                  "The entity groups' unique key variable",
                ),
                'Condition?': type(
                  type({
                    '@ValueA?': type('string').describe("The compare condition bases' value a"),
                    '@ValueB?': type('string').describe("The compare condition bases' value b"),
                  }),
                )
                  .array()
                  .describe("The entity groups' conditions"),
                'Filter?': type(
                  type({
                    '@IsOr?': type('boolean').describe("The filter bases' is or"),
                    '@Property?': type('string').describe("The filter bases' property"),
                    '@Value?': type('string').describe("The filter bases' value"),
                  }),
                )
                  .array()
                  .describe("The entity groups' filters"),
                'Order?': type(
                  type({ '@Property?': type('string').describe("The order by bases' property") }),
                )
                  .array()
                  .describe("The entity groups' ordering"),
                'Output?': type(
                  type({
                    '@MaxLength?': type('string').describe("The output bases' max length"),
                    '@Output?': type(
                      "'Element' | 'Attribute' | 'Variable' | 'VariableSum' | 'VariableAppend' | 'VariablePrepend' | 'ElementDatePart' | 'InnerText'",
                    ).describe("The output bases' output"),
                  }),
                )
                  .array()
                  .describe("The entity groups' outputs"),
              }),
            ).array(),
          }).describe("The querys' groups"),
          'RootNodeName?': type('string').describe("The querys' root node name"),
          'SuppressMetricAttributes?': type('boolean').describe(
            "The querys' suppress metric attributes",
          ),
          'Variables?': type({
            'Variable?': type(
              type({
                '@Name?': type('string').describe("The name value pairs' name"),
                '@Value?': type('string').describe("The name value pairs' value"),
              }),
            ).array(),
          }).describe("The querys' variables"),
        }).describe("The report definitions' report query"),
        'SupportedTransforms?': type('string').describe(
          "The report definitions' supported transforms",
        ),
        'Title?': type('string').describe("The report definitions' title"),
        'Version?': type('string').describe("The report definitions' version"),
      }),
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
  .input(type({ ReportDefinitionId: type('string') }))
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
  .input(type({ ReportDefinitionId: type('string') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
