import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AccessSchema,
  AccountingSchema,
  AccountingYearSchema,
  BankSchema,
  BankStatementSchema,
  CollectiveDecisionSchema,
  CompanyEntitySchema,
  ContractSchema,
  ContractualDocumentSchema,
  ContractualRelationshipSchema,
  CorporateTaxDeclarationSchema,
  CustomerSchema,
  DocumentSchema,
  EmployeeSchema,
  ExpenseProofSchema,
  ExpenseReportSchema,
  FolderSchema,
  FollowUpSchema,
  GroupSchema,
  InsuranceSchema,
  InvoiceSchema,
  LegalSchema,
  LoanSchema,
  MessageSchema,
  OtherTaxSchema,
  PasswordSchema,
  PaySlipSchema,
  PayrollSchema,
  PersonSchema,
  PortfolioSchema,
  ProfessionalVehicleSchema,
  ProviderSchema,
  SectionSchema,
  SocialContractSchema,
  SocialDeclarationSchema,
  SocialRegimeSchema,
  SpaceSchema,
  SpacesInvoicingSchema,
  TaxContractSchema,
  TriggerSchema,
  VATDeclarationSchema,
} from '../components'

const t = initTRPC.create()

export const spacesRouter = t.router({
  getSpaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['private'],
            }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
                jsonSchemaExamples: ['company'],
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SA'] })),
          Logo: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [5146486846] }),
          ),
          TemplateSpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PKOJOFOFKAOKF'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['company'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['private'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
                jsonSchemaExamples: ['company'],
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
          ModificationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['company'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          body: Schema.Struct({
            Logo: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
                ),
              }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            TemplateSpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PHAOH8486'] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdAccountingYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201603'] })),
          EffectiveDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160301'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = AccountingYearSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdAccountingYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            NetIncome: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [52634.36] }),
            ),
            NetPosition: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [14580.36] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
            Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
            TaxableIncome: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
            ),
            Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCollectiveDecision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160302,null'] }),
          ),
          Event: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OGM'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          HasCompanyRegistrationCertificate: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          HasStatus: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          HasSireneRegister: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          HasMinutes: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = CollectiveDecisionSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCollectiveDecision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180202'] })),
            DividendDistributions: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [1025.36] }),
            ),
            DividendDistributionsDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20180203'] }),
            ),
            Event: Schema.optionalKey(
              Schema.Literals([
                'EGM',
                'CGM',
                'OGM',
                'ConstituentAssembly',
                'SolePartner',
                'OtherEvent',
                'Other',
                'Office',
                'ExecutiveCommittee',
                'Consulting',
                'Board',
                'PartnersMeeting',
              ]).annotate({
                description:
                  "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
                jsonSchemaExamples: ['EGM'],
              }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Source de France'] }),
          ),
          LegalName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Source de France SAS'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12356213854'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CompanyEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCompanyEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T198746'] }),
          body: Schema.Struct({
            ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
            ),
            LegalName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
            ),
            LegalStatut: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['SAS'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
            ),
            Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
            VatNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Source de France'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12356213854'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CompanyEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          companyId: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdCompanyEntitiesCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          companyId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          body: Schema.Struct({
            ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
            ),
            LegalName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
            ),
            LegalStatut: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['SAS'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
            ),
            Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
            VatNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesPersonIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
            ),
            Email: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
              ),
            ),
            Phone: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCompanyEntitiesPersonIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          body: Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
            ),
            Email: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
              ),
            ),
            Phone: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          designation: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdDocumentsDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          body: Schema.Struct({
            DocumentId: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['POFA872498'] })),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ZipFile: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['KPFKPKAAFKFJ'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdFoldersFolderIdPersonsMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Active: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['no'] })),
            IsAdmin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yes'] })),
            MemberId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['P12345'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Role: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['collaborator'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          body: Schema.Struct({
            Groups: Schema.optionalKey(
              Schema.Union([
                Schema.Literal('tax'),
                Schema.Literal('wealth management'),
                Schema.Literal('social'),
                Schema.Literal('social manager'),
                Schema.Literal('purchases'),
                Schema.Literal('sales'),
                Schema.Literal('legal'),
                Schema.Literal('accounting'),
              ]).annotate({ jsonSchemaExamples: [['social', 'legal']] }),
            ),
            IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
            Role: Schema.optionalKey(
              Schema.Literals(['collaborator', 'assistant', 'empty']).annotate({
                jsonSchemaExamples: ['collaborator'],
              }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T198NFNIAJFAA46'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          PersonId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PAIHIHFA79TFA'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T198746'] }),
          body: Schema.Struct({
            EndDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroupsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = GroupSchema
          const M1 = Schema.Struct({
            Accesses: Schema.optionalKey(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PAHIA1564165'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Social'] }),
                ),
                Right: Schema.optionalKey(
                  Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                ),
              }),
            ),
            Persons: Schema.optionalKey(
              Schema.Struct({
                MemberId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PAHIA1564165'] }),
                ),
              }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          body: Schema.Struct({
            EndDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdGroupsGroupIdFoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupIdFoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          body: Schema.Struct({
            Right: Schema.optionalKey(
              Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdGroupsGroupIdPersonsMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupIdPersonsMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdLegal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LegalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdLegal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          body: LegalSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['employee'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Germain'] })),
          Validated: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['maxgermain@maxgermain.com'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          body: Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Birth: Schema.optionalKey(
              Schema.Struct({
                Date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
                ),
                Place: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Lille'] }),
                ),
              }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
            ),
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] }),
            ),
            Mobile: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            Sex: Schema.optionalKey(
              Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Germain'] })),
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['employee'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Validated: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['maxgermain@maxgermain.com'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPersonsMemberIdPlayer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.Literals([
            'guest',
            'owner',
            'manager',
            'assistant',
            'collaborator',
          ]).annotate({ jsonSchemaExamples: ['guest'] }),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20210203'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PersonSchema
          const M1 = Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
          })
          const M2 = Schema.Struct({
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
          })
          const M3 = Schema.Struct({
            MemberId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['P1A6FD090A'] }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdPersonsPersonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPersonsPersonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          body: Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Birth: Schema.optionalKey(
              Schema.Struct({
                Date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
                ),
                Place: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Lille'] }),
                ),
              }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
            ),
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] }),
            ),
            Mobile: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            Sex: Schema.optionalKey(
              Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
            ),
            Email: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
              ),
            ),
            Phone: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersonsPersonIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          body: Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
            ),
            Email: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
              ),
            ),
            Phone: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdPersonsPersonIdDetailsDesignation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          designation: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdPortfolios: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = PortfolioSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersonsPersonIdPortfolios: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['My Portfolio'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPortfoliosPortfolioIdPersonsMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          portfolioId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          body: Schema.Struct({
            Apply: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            Groups: Schema.optionalKey(
              Schema.Union([
                Schema.Literal('tax'),
                Schema.Literal('wealth management'),
                Schema.Literal('social'),
                Schema.Literal('social manager'),
                Schema.Literal('purchases'),
                Schema.Literal('sales'),
                Schema.Literal('legal'),
                Schema.Literal('accounting'),
              ]).annotate({ jsonSchemaExamples: [['social', 'legal']] }),
            ),
            IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
            Role: Schema.optionalKey(
              Schema.Literals(['collaborator', 'assistant', 'empty']).annotate({
                jsonSchemaExamples: ['collaborator'],
              }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdProfessionalVehicles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['peugeot'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = ProfessionalVehicleSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdProfessionalVehicles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
            ),
            CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            DateIn: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20201802'] }),
            ),
            DateOut: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20201802'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'clio']] }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
            RegistrationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
            ),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
            ),
            Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
            Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSettingsNf203Logs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdSettingsNf203Logs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my first code'] }),
            ),
            Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['code 1'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          body: Schema.Struct({
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my first code'] }),
            ),
            Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['code 1'] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdStatusCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdTaxContracts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = TaxContractSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdTaxContracts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['année 2019'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdTriggersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['collect'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdTriggersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['collect'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdCommonFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdCommonFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCompanyEntitiesIdFollowUps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          CustomerNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCustomersAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          CustomerNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          FullText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['durand'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['payslip'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pdf'] })),
            Folders: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['PHFIHA393'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                  ),
                }),
              ),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201802] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdExtend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = DocumentSchema
            const M1 = Schema.Struct({ Extend: Schema.optionalKey(Schema.Struct({})) })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdExtend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Class: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
          ),
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PHFIHA393'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                ),
              }),
            ),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdMailing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Société Dupond'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNb: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          Price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.37'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdMailingprice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNb: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          Price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.37'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdVersionsCurrent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Class: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Access: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                DownloadedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20210205'] }),
                ),
                FirstName: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Martin'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
                ),
                SeenOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20180201'] }),
                ),
              }),
            ),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Class: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdAccounting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201802] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Class: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Class: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
          File: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['JFOJAOJF='] }),
              ),
            }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          SSNumber: Schema.optionalKey(Schema.String),
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployeesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          SSNumber: Schema.optionalKey(Schema.String),
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployersAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdExtend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Extend: Schema.optionalKey(
            Schema.Struct({}).annotate({ jsonSchemaExamples: [{ test: 'test' }] }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
          ModificationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['company'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdExtend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Secrétariat juridique'] }),
          ),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
          RootFolders: Schema.optionalKey(
            Schema.Literal('all').annotate({ jsonSchemaExamples: ['all'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Secrétariat juridique'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
          Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
          StatementDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
          ),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
          ),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]).annotate({ jsonSchemaExamples: ['quotation'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          Order: Schema.optionalKey(
            Schema.Literals([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
          ),
          Rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [10.63] }),
          ),
          TaxBase: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [123.36] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Account: Schema.optionalKey(
            Schema.Literals([
              'CAB',
              'IKM',
              'PRK',
              'TXI',
              'VOY',
              'PTT',
              'FHR',
              'DIV',
              'RES',
            ]).annotate({ jsonSchemaExamples: ['CAB'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
          ),
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          ExpenseReportId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
          ),
          Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
          Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
          ProcessingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
          ),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
          InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          Number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
          ),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
          ),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PayrollSchema
          const M1 = Schema.Struct({
            PayrollId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PJOFAP2089'] }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          NetAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [400.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          FixedGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          NetAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          Vacation: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [20.5] }),
          ),
          VariableGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          ContractDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
          ),
          ContractDuration: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
          ),
          ContractualChange: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
          ),
          Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
          WageDevelopments: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          CollectedVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          CreditVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [400.5] }),
          ),
          DeductibleVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [20.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          ExemptTurnover: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
          PayableVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          TaxableTurnover: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = FolderSchema
          const M1 = Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
          })
          const M2 = Schema.Struct({
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdAccountingYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdAccountingYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            NetIncome: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [52634.36] }),
            ),
            NetPosition: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [14580.36] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
            Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
            TaxableIncome: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
            ),
            Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdAccountings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Accounting'] })),
          Workbook: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Accounting'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Invoice'] })),
          AccountedOn: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180201,null'] }),
          ),
          WithFolders: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yes'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdAccountingsJournal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          DeliveryDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20191123082536,null'] }),
          ),
          AccountingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20170215,null'] }),
          ),
          Number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['12,17'] }),
          ),
          Workbook: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cashwoucher'] }),
          ),
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201802'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delivered'] })),
          TargetFolderName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Exercice*'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            AccountingDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181123'] }),
            ),
            AccountingDocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['P0I4UIBH91'] }),
            ),
            Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delivered'] })),
            DeliveryDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181123082356'] }),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PJDAKAZ9299'] })),
            Number: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
            ),
            TargetFolder: Schema.optionalKey(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['P90742HB'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Exercice clos le'] }),
                ),
              }),
            ),
            Workbook: Schema.optionalKey(
              Schema.Literals([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
            ),
            YearMonth: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['201811'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            ContractReference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdBankStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201603'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BankStatementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdBankStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              Balance: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Number: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
              ),
              StatementDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Balance: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Number: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
              ),
              StatementDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdCollectiveDecision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180202'] })),
            DividendDistributions: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [1025.36] }),
            ),
            DividendDistributionsDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20180203'] }),
            ),
            Event: Schema.optionalKey(
              Schema.Literals([
                'EGM',
                'CGM',
                'OGM',
                'ConstituentAssembly',
                'SolePartner',
                'OtherEvent',
                'Other',
                'Office',
                'ExecutiveCommittee',
                'Consulting',
                'Board',
                'PartnersMeeting',
              ]).annotate({
                description:
                  "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
                jsonSchemaExamples: ['EGM'],
              }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCommonFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Folder one'] })),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdCommonFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            Rights: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCommonFoldersAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Folder one'] })),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractingPartner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Class: Schema.optionalKey(
              Schema.Literals(['CompanyEntity', 'Person']).annotate({
                jsonSchemaExamples: ['Person'],
              }),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
            Role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['employee'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractingPartnerSpace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Class: Schema.optionalKey(
              Schema.Literals(['CompanyEntity', 'Person']).annotate({
                jsonSchemaExamples: ['Person'],
              }),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
            Role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['employee'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractualDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]).annotate({ jsonSchemaExamples: ['amendment'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContractualDocumentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdContractualDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              Amount: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] }),
              ),
              Designation: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Reference: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals([
                  'contract',
                  'engagement-letter',
                  'amendment',
                  'purchase-order',
                  'delivery-order',
                  'quotation',
                  'other',
                ]).annotate({ jsonSchemaExamples: ['quotation'] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Amount: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              Designation: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Reference: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals([
                  'contract',
                  'engagement-letter',
                  'amendment',
                  'purchase-order',
                  'delivery-order',
                  'quotation',
                  'other',
                ]).annotate({ jsonSchemaExamples: ['quotation'] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractualRelationship: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContractualRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCoporateTaxDeclarations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CorporateTaxDeclarationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdCoporateTaxDeclarations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Order: Schema.optionalKey(
                Schema.Literals([
                  '1st advance',
                  '2nd advance',
                  '3rd advance',
                  '4th advance',
                  'regularization',
                ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
              ),
              Rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [10.63] }),
              ),
              TaxBase: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [123.36] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Order: Schema.optionalKey(
                Schema.Literals([
                  '1st advance',
                  '2nd advance',
                  '3rd advance',
                  '4th advance',
                  'regularization',
                ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
              ),
              Rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [10.63] }),
              ),
              TaxBase: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [123.36] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CustomerSchema
          const M1 = Schema.Struct({
            Actors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Active: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['no'] }),
                  ),
                  IsAdmin: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['yes'] }),
                  ),
                  MemberId: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['P12345'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
                  ),
                  Role: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['collaborator'] }),
                  ),
                }),
              ),
            ),
            ClientSpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PDHIADHIA'] }),
            ),
            PortfolioId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PJFAIOJFR'] }),
            ),
            SecondaryPortfolioIds: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PJFAIOJFR'] })),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            CustomerNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            KeepOld: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PortfolioId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
            ),
            SecondaryPortfolioId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDeliveriesJournal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          DeliveryDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20191123082536,null'] }),
          ),
          AccountingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20170215,null'] }),
          ),
          Number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['12,17'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
          TargetFolderName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Exercice*'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
            DeleteDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20220223'] }),
            ),
            DeliveryDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181123082356'] }),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PJDAKAZ9299'] })),
            Number: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
            ),
            TargetFolder: Schema.optionalKey(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['P90742HB'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Exercice clos le'] }),
                ),
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture EDF'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Contract'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            ContractType: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['01'] }),
            ),
            EmployeeNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Function: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            SSNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseProofs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'W', 'V']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          NoExpenseReport: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['1'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExpenseProofSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdExpenseProofs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              Account: Schema.optionalKey(
                Schema.Literals([
                  'CAB',
                  'IKM',
                  'PRK',
                  'TXI',
                  'VOY',
                  'PTT',
                  'FHR',
                  'DIV',
                  'RES',
                ]).annotate({ jsonSchemaExamples: ['CAB'] }),
              ),
              ArchivalDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
              ),
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              ExpenseDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              ExpenseReportId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
              ),
              Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
              Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
              Status: Schema.optionalKey(
                Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
            Schema.Struct({
              Account: Schema.optionalKey(
                Schema.Literals([
                  'CAB',
                  'IKM',
                  'PRK',
                  'TXI',
                  'VOY',
                  'PTT',
                  'FHR',
                  'DIV',
                  'RES',
                ]).annotate({ jsonSchemaExamples: ['CAB'] }),
              ),
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              ArchivalDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              ExpenseDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              ExpenseReportId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
              Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
              Status: Schema.optionalKey(
                Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          WithExtend: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          ProcessingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180526,null'] }),
          ),
          ExpenseDate: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['20180526,null'] }),
          ),
          SortOrder: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          SortName: Schema.optionalKey(
            Schema.Literals(['ExpenseDate', 'InclVAT', 'Title']).annotate({
              jsonSchemaExamples: ['ExpenseDate'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExpenseReportSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdExpenseReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              ExpenseDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
              ProcessingDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              ExpenseDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
              ProcessingDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          expenseReportId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321'] })),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'W', 'V']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20180202000000] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExpenseProofSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsuranceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            CustomerNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PolicyNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['1358'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['factrure'] })),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [23585] })),
          InclVAT: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: ['100.50,123.69'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: ['102.50,123.69'] }),
          ),
          DueDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201231,20211231'] }),
          ),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201,20211201'] }),
          ),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          AccountedOn: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20220101'] }),
          ),
          WithExtend: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['202102,null'] }),
          ),
          Extend: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
              ],
            }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          SortOrder: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          SortName: Schema.optionalKey(
            Schema.Literals([
              'DueDate',
              'PaymentDate',
              'InvoiceDate',
              'InclVAT',
              'Contracting',
              'Title',
            ]).annotate({ jsonSchemaExamples: ['PaymentDate'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              DueDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20190130] }),
              ),
              InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
              InvoiceDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              Number: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
              ),
              PaymentDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals([
                  'commercial-invoice',
                  'credit-note',
                  'amending-invoice',
                  'self-billing',
                  'credit-self-billing',
                  'down-payment-invoice',
                  'informations-invoice',
                ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DueDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20190130] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
              InvoiceDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              Number: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
              ),
              PaymentDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals([
                  'commercial-invoice',
                  'credit-note',
                  'amending-invoice',
                  'self-billing',
                  'credit-self-billing',
                  'down-payment-invoice',
                  'informations-invoice',
                ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdLegalEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Class: Schema.optionalKey(
            Schema.Literals(['CompanyEntity', 'Person']).annotate({
              jsonSchemaExamples: ['Person'],
            }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1000] }),
            ),
            Category: Schema.optionalKey(
              Schema.Literals([
                'debt spreading',
                'bank loan',
                'current account',
                'overdraft agreement',
                'leasing',
                'obligation',
              ]).annotate({ jsonSchemaExamples: ['debt spreading'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
            ),
            DueAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1000.6] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2.5] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
            TotalCost: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10200] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['*welcom*'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          MessageDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
          ),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MessageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            MessageDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Notify: Schema.optionalKey(
              Schema.Struct({
                How: Schema.optionalKey(
                  Schema.Literals(['std', 'mail', 'sms']).annotate({ jsonSchemaExamples: ['sms'] }),
                ),
                MemberIds: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ jsonSchemaExamples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }),
                  ),
                ),
              }),
            ),
            Text: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = MessageSchema
          const M1 = Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
          })
          const M2 = Schema.Struct({
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
          body: Schema.Struct({
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            MessageDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Notify: Schema.optionalKey(
              Schema.Struct({
                How: Schema.optionalKey(
                  Schema.Literals(['std', 'mail', 'sms']).annotate({ jsonSchemaExamples: ['sms'] }),
                ),
                MemberIds: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ jsonSchemaExamples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }),
                  ),
                ),
              }),
            ),
            Text: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdNominativeSocialDeclarations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = PayrollSchema
            const M1 = Schema.Struct({
              PayrollId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PJOFAP2089'] }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdOtherTaxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OtherTaxSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdOtherTaxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Reference: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Reference: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPasswords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = PasswordSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['TJVPJAJJAFA'] }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPasswords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
            ),
            Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
            Link: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] }),
            ),
            Password: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['azerty'] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PasswordSchema
          const M1 = Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
          body: Schema.Struct({
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
            ),
            Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
            Link: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] }),
            ),
            Password: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['azerty'] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPayrolls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Begin: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          End: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PayrollSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayrolls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              EmployeeContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              EmployerContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              NetAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1005.63] }),
              ),
              TotalGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              EmployeeContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              EmployerContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              NetAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1005.63] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              TotalGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          payrollId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          payrollId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPayslips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaySlipSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayslips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              EmployeeContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2000.5] }),
              ),
              EmployerContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [400.5] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              FixedGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              NetAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1005.63] }),
              ),
              TotalGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
              Vacation: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [20.5] }),
              ),
              VariableGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              EmployeeContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2000.5] }),
              ),
              EmployerContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [400.5] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              FixedGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              NetAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1005.63] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              TotalGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
              Vacation: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [20.5] }),
              ),
              VariableGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPortfolioPortfolioId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          portfolioId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdProfessionalVehicle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdProfessionalVehicle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
            ),
            CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            DateIn: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20201802'] }),
            ),
            DateOut: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20201802'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'clio']] }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
            RegistrationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
            ),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
            ),
            Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
            Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            ProviderNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdRequiredDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['recto verso'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DocIds: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['PIHFAHAF', 'PPJFAJHFHR94982']] }),
              ),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TPKAZ9299'] })),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['passeport'] })),
            Status: Schema.optionalKey(Schema.Literals(['waiting', 'validated', 'ended'])),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
          body: Schema.Struct({
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
          body: Schema.Struct({
            Status: Schema.optionalKey(
              Schema.Literals(['waiting', 'ended', 'validated']).annotate({
                jsonSchemaExamples: ['waiting'],
              }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = SectionSchema
            const M1 = Schema.Struct({
              Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['About'] })),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialContracts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SocialContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdSocialContracts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              ContractDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
              ),
              ContractDuration: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
              ),
              ContractualChange: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Position: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['cadre'] }),
              ),
              WageDevelopments: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              ContractDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
              ),
              ContractDuration: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
              ),
              ContractualChange: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Position: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['cadre'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              WageDevelopments: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialDeclarations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SocialDeclarationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdSocialDeclarations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SocialRegimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Periodicity: Schema.optionalKey(
              Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
                jsonSchemaExamples: ['monthly'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
            Type: Schema.optionalKey(
              Schema.Literals(['mandatory', 'optional', 'null']).annotate({
                jsonSchemaExamples: ['mandatory'],
              }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSumInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [23585] })),
          InclVat: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: ['100.50,101.50'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: ['102.50,101.50'] }),
          ),
          DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201231'] })),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201,null'] }),
          ),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201,null'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1229.5] })),
          InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1329.5] })),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [29.5] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdTaxContract: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdTaxContract: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['taxes foncières'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdVatDeclarations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VATDeclarationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdVatDeclarations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Union([
            Schema.Struct({
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              CollectedVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
              CreditVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [400.5] }),
              ),
              DeductibleVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [20.5] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              ExemptTurnover: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              Number: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['153126'] }),
              ),
              PayableVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2000.5] }),
              ),
              TaxableTurnover: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              CollectedVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              CreditVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [400.5] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DeductibleVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [20.5] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              ExemptTurnover: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Number: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['153126'] }),
              ),
              PayableVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2000.5] }),
              ),
              TaxableTurnover: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
          body: Schema.Union([
            Schema.Struct({
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
            }),
            Schema.Struct({
              Accounting: Schema.optionalKey(
                Schema.Struct({
                  AccountedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                  ),
                  Workbook: Schema.optionalKey(
                    Schema.Literals([
                      'customer',
                      'provider',
                      'bank',
                      'cashWoucher',
                      'fiscal',
                      'insurance',
                      'social',
                      'other',
                      'permanent',
                    ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                  ),
                  YearMonth: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                  ),
                }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P123'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdBanks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BankSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdBanks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            ContractReference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdBanksAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BankSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContracts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContractualRelationshipSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContractualRelationshipSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            CustomerNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PortfolioId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdCustomersAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdInsurances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InsuranceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdInsurances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            CustomerNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PolicyNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['1358'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdInsurancesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InsuranceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdLoans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LoanSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdLoans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1000] }),
            ),
            Category: Schema.optionalKey(
              Schema.Literals([
                'debt spreading',
                'bank loan',
                'current account',
                'overdraft agreement',
                'leasing',
                'obligation',
              ]).annotate({ jsonSchemaExamples: ['debt spreading'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
            ),
            DueAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1000.6] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2.5] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
            TotalCost: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10200] }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdLoansAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LoanSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            ProviderNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdProvidersAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SocialRegimeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdSocialRegimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Periodicity: Schema.optionalKey(
              Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
                jsonSchemaExamples: ['monthly'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
            Type: Schema.optionalKey(
              Schema.Literals(['mandatory', 'optional', 'null']).annotate({
                jsonSchemaExamples: ['mandatory'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SocialRegimeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLoans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LoanSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLoansAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LoanSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdCallForDocument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Categories: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['ID', 'Invoices']] }),
          ),
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first invitation'] }),
          ),
          Contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"],
            }),
          ),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
          Signature: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] }),
          ),
          Subject: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T12FJOAHJ34'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdCallForDocument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Categories: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['ID', 'Invoices']] })),
          ),
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15HBGUFA76'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198JFUAFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            ContractType: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['01'] }),
            ),
            EmployeeNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Function: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            SSNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdEmployeesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15HBGUFA76'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdExchange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = FolderSchema
          const M1 = Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
          })
          const M2 = Schema.Struct({
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdFollowUps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FollowUpSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first invitation'] }),
          ),
          Contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] }),
                ),
                Right: Schema.optionalKey(
                  Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                ),
              }),
            ),
          ),
          GroupIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] }),
            ),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          MemberId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PAIHIHFA79TFA'] }),
          ),
          Message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"],
            }),
          ),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
          Signature: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] }),
          ),
          Subject: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] }),
                ),
                Right: Schema.optionalKey(
                  Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                ),
              }),
            ),
          ),
          GroupIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] }),
            ),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          EmployeeAccess: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] }),
                ),
                Right: Schema.optionalKey(
                  Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                ),
              }),
            ),
          ),
          GroupIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] }),
            ),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          EmployeeAccess: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] }),
                ),
                Right: Schema.optionalKey(
                  Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                ),
              }),
            ),
          ),
          GroupIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] }),
            ),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdInvitationInvitationIdSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          invitationId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"],
            }),
          ),
          Signature: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] }),
          ),
          Subject: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsMemberIdFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = AccessSchema
          const M1 = FolderSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsMemberIdFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          body: Schema.Struct({
            ...Schema.Struct({
              Right: Schema.optionalKey(
                Schema.Literals(['write', 'read', 'none']).annotate({
                  jsonSchemaExamples: ['write'],
                }),
              ),
            }).fields,
            ...Schema.Struct({
              About: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
              ),
              Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
              Keywords: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  jsonSchemaExamples: [['paris', 'comptabilité']],
                }),
              ),
              Level: Schema.optionalKey(
                Schema.Literals(['confidential', 'regular', 'public']).annotate({
                  jsonSchemaExamples: ['confidential'],
                }),
              ),
            }).fields,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdProvidersAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['durand'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          QueryContext: Schema.optionalKey(
            Schema.Struct({
              Class: Schema.optionalKey(
                Schema.Literals(['Folder', 'Document', 'Message']).annotate({
                  jsonSchemaExamples: ['Folder'],
                }),
              ),
              Filters: Schema.optionalKey(
                Schema.Struct({
                  DocumentClass: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['payslip'] }),
                  ),
                  ExcludedFolders: Schema.optionalKey(Schema.Array(Schema.String)),
                  IncludedFolders: Schema.optionalKey(
                    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['POJFA9492']] })),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Count: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Class: Schema.optionalKey(
                  Schema.Literals(['Document', 'Message', 'Folder']).annotate({
                    jsonSchemaExamples: ['Folder'],
                  }),
                ),
                Count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
                ),
              }),
            ),
          ),
          Results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Class: Schema.optionalKey(
                  Schema.Literals(['Document', 'Message', 'Folder']).annotate({
                    jsonSchemaExamples: ['Folder'],
                  }),
                ),
                Extract: Schema.optionalKey(
                  Schema.Struct({
                    Text: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['le dossier social'] }),
                    ),
                    Where: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Content'] }),
                    ),
                  }),
                ),
                Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P94901'] })),
                Label: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Document 1'] }),
                ),
                Location: Schema.optionalKey(
                  Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Document 1'] })),
                ),
                Score: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [15.5656] }),
                ),
                Specific: Schema.optionalKey(
                  Schema.Struct({
                    Extension: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['pdf'] }),
                    ),
                  }),
                ),
              }),
            ),
          ),
          TotalCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSocialRegimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SocialRegimeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSocialRegimesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SocialRegimeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSpacesInvoicings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SpacesInvoicingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
