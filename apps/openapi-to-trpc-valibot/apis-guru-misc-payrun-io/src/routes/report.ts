import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReportDefinitionSchema } from '../components'

const t = initTRPC.create()

export const ReportRouter = t.router({
  getReportACTPAYINSRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        EmployeeKey: v.string(),
        ActiveOn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        FromDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ToDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        Type: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportAOELIABILITYRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDPSMSGRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        FromDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ToDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        MessageTypes: v.optional(v.string()),
        MessageStatuses: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportEMPSUMRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        ContextDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportGRO2NETRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportHOLBALRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        HolidayYearEnd: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        EmployeeCodes: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportJOURNALRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        PayFrequency: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        LedgerTarget: v.string(),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportLASTPAYDATERun: t.procedure
    .input(v.object({ EmployerKey: v.string(), EmployeeKey: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportNETPAYRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportNEXTPERIODRun: t.procedure
    .input(v.object({ EmployerKey: v.string(), PayScheduleKey: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP11SUMRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP32Run: t.procedure
    .input(v.object({ EmployerKey: v.string(), TaxYear: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP32SUMRun: t.procedure
    .input(v.object({ EmployerKey: v.string(), TaxYear: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP45Run: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        EmployeeKey: v.string(),
        TransformDefinitionKey: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP60Run: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        TaxYear: v.string(),
        EmployeeCodes: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAPDISRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        PensionKey: v.string(),
        MessageFunctionCode: v.string(),
        TransformDefinitionKey: v.optional(v.string()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPASSRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        PensionKey: v.string(),
        MessageFunctionCode: v.string(),
        IntermediaryId: v.string(),
        DocumentId: v.string(),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAYDASHBOARDRun: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        EmployeeCodes: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        PublicationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAYSLIP3Run: t.procedure
    .input(
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        EmployeeCodes: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPENLIABILITYRun: t.procedure
    .input(v.object({ EmployerKey: v.string(), TaxYear: v.string(), PensionKey: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportReportDefinitionId: t.procedure
    .input(v.object({ ReportDefinitionId: v.string() }))
    .output(ReportDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportReportDefinitionId: t.procedure
    .input(
      v.object({
        ReportDefinitionId: v.string(),
        ReportDefinition: v.optional(
          v.partial(
            v.object({
              Active: v.pipe(v.boolean(), v.description("The report definitions' active")),
              Readonly: v.pipe(v.boolean(), v.description("The report definitions' readonly")),
              ReportQuery: v.pipe(
                v.partial(
                  v.object({
                    Encoding: v.pipe(v.string(), v.description("The querys' encoding")),
                    ExcludeNullOrEmptyElements: v.pipe(
                      v.boolean(),
                      v.description("The querys' exclude null or empty elements"),
                    ),
                    Groups: v.pipe(
                      v.partial(
                        v.object({
                          Group: v.array(
                            v.partial(
                              v.object({
                                '@GroupName': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' group name"),
                                ),
                                '@ItemName': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' item name"),
                                ),
                                '@LoopExpression': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' loop expression"),
                                ),
                                '@Predicate': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' predicate"),
                                ),
                                '@Selector': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' selector"),
                                ),
                                '@UniqueKeyVariable': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' unique key variable"),
                                ),
                                Condition: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        '@ValueA': v.pipe(
                                          v.string(),
                                          v.description("The compare condition bases' value a"),
                                        ),
                                        '@ValueB': v.pipe(
                                          v.string(),
                                          v.description("The compare condition bases' value b"),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description("The entity groups' conditions"),
                                ),
                                Filter: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        '@IsOr': v.pipe(
                                          v.boolean(),
                                          v.description("The filter bases' is or"),
                                        ),
                                        '@Property': v.pipe(
                                          v.string(),
                                          v.description("The filter bases' property"),
                                        ),
                                        '@Value': v.pipe(
                                          v.string(),
                                          v.description("The filter bases' value"),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description("The entity groups' filters"),
                                ),
                                Order: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        '@Property': v.pipe(
                                          v.string(),
                                          v.description("The order by bases' property"),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description("The entity groups' ordering"),
                                ),
                                Output: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        '@MaxLength': v.pipe(
                                          v.string(),
                                          v.description("The output bases' max length"),
                                        ),
                                        '@Output': v.pipe(
                                          v.picklist([
                                            'Element',
                                            'Attribute',
                                            'Variable',
                                            'VariableSum',
                                            'VariableAppend',
                                            'VariablePrepend',
                                            'ElementDatePart',
                                            'InnerText',
                                          ]),
                                          v.description("The output bases' output"),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description("The entity groups' outputs"),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                      v.description("The querys' groups"),
                    ),
                    RootNodeName: v.pipe(v.string(), v.description("The querys' root node name")),
                    SuppressMetricAttributes: v.pipe(
                      v.boolean(),
                      v.description("The querys' suppress metric attributes"),
                    ),
                    Variables: v.pipe(
                      v.partial(
                        v.object({
                          Variable: v.array(
                            v.partial(
                              v.object({
                                '@Name': v.pipe(
                                  v.string(),
                                  v.description("The name value pairs' name"),
                                ),
                                '@Value': v.pipe(
                                  v.string(),
                                  v.description("The name value pairs' value"),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                      v.description("The querys' variables"),
                    ),
                  }),
                ),
                v.description("The report definitions' report query"),
              ),
              SupportedTransforms: v.pipe(
                v.string(),
                v.description("The report definitions' supported transforms"),
              ),
              Title: v.pipe(v.string(), v.description("The report definitions' title")),
              Version: v.pipe(v.string(), v.description("The report definitions' version")),
            }),
          ),
        ),
      }),
    )
    .output(ReportDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportReportDefinitionId: t.procedure
    .input(v.object({ ReportDefinitionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportReportDefinitionIdRun: t.procedure
    .input(v.object({ ReportDefinitionId: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
