import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReportDefinitionSchema } from '../components'

const t = initTRPC.create()

export const ReportRouter = t.router({
  getReportACTPAYINSRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          EmployeeKey: Schema.String,
          ActiveOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          FromDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ToDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          Type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportAOELIABILITYRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          TaxPeriod: Schema.optionalKey(Schema.String),
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDPSMSGRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          FromDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ToDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          MessageTypes: Schema.optionalKey(Schema.String),
          MessageStatuses: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportEMPSUMRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          ContextDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportGRO2NETRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          TaxPeriod: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportHOLBALRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          HolidayYearEnd: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          EmployeeCodes: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportJOURNALRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayFrequency: Schema.String,
          TaxYear: Schema.String,
          TaxPeriod: Schema.optionalKey(Schema.String),
          LedgerTarget: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportLASTPAYDATERun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerKey: Schema.String, EmployeeKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportNETPAYRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          TaxPeriod: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportNEXTPERIODRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerKey: Schema.String, PayScheduleKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP11SUMRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP32Run: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerKey: Schema.String, TaxYear: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP32SUMRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerKey: Schema.String, TaxYear: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP45Run: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          EmployeeKey: Schema.String,
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP60Run: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          TaxYear: Schema.String,
          EmployeeCodes: Schema.optionalKey(Schema.String),
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAPDISRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          PaymentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          PensionKey: Schema.String,
          MessageFunctionCode: Schema.String,
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPASSRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          PaymentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          PensionKey: Schema.String,
          MessageFunctionCode: Schema.String,
          IntermediaryId: Schema.String,
          DocumentId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAYDASHBOARDRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          EmployeeCodes: Schema.optionalKey(Schema.String),
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
          PaymentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          PublicationDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAYSLIP3Run: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          EmployeeCodes: Schema.optionalKey(Schema.String),
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
          PaymentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPENLIABILITYRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          TaxYear: Schema.String,
          PensionKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportReportDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReportDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportReportDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReportDefinitionId: Schema.String,
          ReportDefinition: Schema.optionalKey(
            Schema.Struct({
              Active: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The report definitions' active" }),
              ),
              Readonly: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The report definitions' readonly" }),
              ),
              ReportQuery: Schema.optionalKey(
                Schema.Struct({
                  Encoding: Schema.optionalKey(
                    Schema.String.annotate({ description: "The querys' encoding" }),
                  ),
                  ExcludeNullOrEmptyElements: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: "The querys' exclude null or empty elements",
                    }),
                  ),
                  Groups: Schema.optionalKey(
                    Schema.Struct({
                      Group: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            '@GroupName': Schema.optionalKey(
                              Schema.String.annotate({
                                description: "The entity groups' group name",
                              }),
                            ),
                            '@ItemName': Schema.optionalKey(
                              Schema.String.annotate({
                                description: "The entity groups' item name",
                              }),
                            ),
                            '@LoopExpression': Schema.optionalKey(
                              Schema.String.annotate({
                                description: "The entity groups' loop expression",
                              }),
                            ),
                            '@Predicate': Schema.optionalKey(
                              Schema.String.annotate({
                                description: "The entity groups' predicate",
                              }),
                            ),
                            '@Selector': Schema.optionalKey(
                              Schema.String.annotate({
                                description: "The entity groups' selector",
                              }),
                            ),
                            '@UniqueKeyVariable': Schema.optionalKey(
                              Schema.String.annotate({
                                description: "The entity groups' unique key variable",
                              }),
                            ),
                            Condition: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  '@ValueA': Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: "The compare condition bases' value a",
                                    }),
                                  ),
                                  '@ValueB': Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: "The compare condition bases' value b",
                                    }),
                                  ),
                                }),
                              ).annotate({ description: "The entity groups' conditions" }),
                            ),
                            Filter: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  '@IsOr': Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description: "The filter bases' is or",
                                    }),
                                  ),
                                  '@Property': Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: "The filter bases' property",
                                    }),
                                  ),
                                  '@Value': Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: "The filter bases' value",
                                    }),
                                  ),
                                }),
                              ).annotate({ description: "The entity groups' filters" }),
                            ),
                            Order: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  '@Property': Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: "The order by bases' property",
                                    }),
                                  ),
                                }),
                              ).annotate({ description: "The entity groups' ordering" }),
                            ),
                            Output: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  '@MaxLength': Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: "The output bases' max length",
                                    }),
                                  ),
                                  '@Output': Schema.optionalKey(
                                    Schema.Literals([
                                      'Element',
                                      'Attribute',
                                      'Variable',
                                      'VariableSum',
                                      'VariableAppend',
                                      'VariablePrepend',
                                      'ElementDatePart',
                                      'InnerText',
                                    ]).annotate({ description: "The output bases' output" }),
                                  ),
                                }),
                              ).annotate({ description: "The entity groups' outputs" }),
                            ),
                          }),
                        ),
                      ),
                    }).annotate({ description: "The querys' groups" }),
                  ),
                  RootNodeName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The querys' root node name" }),
                  ),
                  SuppressMetricAttributes: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: "The querys' suppress metric attributes",
                    }),
                  ),
                  Variables: Schema.optionalKey(
                    Schema.Struct({
                      Variable: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            '@Name': Schema.optionalKey(
                              Schema.String.annotate({ description: "The name value pairs' name" }),
                            ),
                            '@Value': Schema.optionalKey(
                              Schema.String.annotate({
                                description: "The name value pairs' value",
                              }),
                            ),
                          }),
                        ),
                      ),
                    }).annotate({ description: "The querys' variables" }),
                  ),
                }).annotate({ description: "The report definitions' report query" }),
              ),
              SupportedTransforms: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The report definitions' supported transforms",
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ description: "The report definitions' title" }),
              ),
              Version: Schema.optionalKey(
                Schema.String.annotate({ description: "The report definitions' version" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportReportDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportReportDefinitionIdRun: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
