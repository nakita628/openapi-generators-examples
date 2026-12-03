import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const AccessSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Right: Schema.optionalKey(
    Schema.Literals(['write', 'read', 'none']).annotate({ jsonSchemaExamples: ['write'] }),
  ),
})

export type AccessSchema = Schema.Schema.Type<typeof AccessSchema>

export const DocumentSchema = Schema.Struct({
  Author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] })),
  Class: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
  ),
  Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
  Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
  Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
  Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pdf'] })),
  FolderDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20161203020506'] }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
  Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] })),
})

export type DocumentSchema = Schema.Schema.Type<typeof DocumentSchema>

export const AccountingSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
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
        YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201802] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type AccountingSchema = Schema.Schema.Type<typeof AccountingSchema>

export const FolderSchema = Schema.Struct({
  About: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
  ),
  ArchivalDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
  Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Keywords: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
  ),
  Level: Schema.optionalKey(
    Schema.Literals(['confidential', 'regular', 'public']).annotate({
      jsonSchemaExamples: ['confidential'],
    }),
  ),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
  Parent: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TIOPHNA'] })),
})

export type FolderSchema = Schema.Schema.Type<typeof FolderSchema>

export const AccountingYearSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Comment: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
    ),
    End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
    NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
    NetPosition: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [14580.36] })),
    Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20171231'] })),
    Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
    TaxableIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [869523.36] })),
    Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type AccountingYearSchema = Schema.Schema.Type<typeof AccountingYearSchema>

export const ContractSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] })),
    End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
    Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ContractSchema = Schema.Schema.Type<typeof ContractSchema>

export const BankSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    ContractReference: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['banque prêt entreprise'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type BankSchema = Schema.Schema.Type<typeof BankSchema>

export const BankStatementSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    AccountedOn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20201231] })),
    Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
    Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
    StatementDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type BankStatementSchema = Schema.Schema.Type<typeof BankStatementSchema>

export const BusinessGroupSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] })),
})

export type BusinessGroupSchema = Schema.Schema.Type<typeof BusinessGroupSchema>

export const CallForDocumentSchema = Schema.Struct({
  Categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['ID', 'Invoices']] }),
  ),
  ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
  Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first invitation'] })),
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
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
  Signature: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] })),
  Subject: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
  ),
})

export type CallForDocumentSchema = Schema.Schema.Type<typeof CallForDocumentSchema>

export const CollectiveDecisionSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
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
      ]).annotate({ jsonSchemaExamples: ['EGM'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type CollectiveDecisionSchema = Schema.Schema.Type<typeof CollectiveDecisionSchema>

export const LegalEntitySchema = Schema.Struct({
  ArchivalDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
})

export type LegalEntitySchema = Schema.Schema.Type<typeof LegalEntitySchema>

export const CompanyEntitySchema = (() => {
  const M0 = LegalEntitySchema
  const M1 = Schema.Struct({
    ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
    LegalName: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
    ),
    LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
    RegistrationNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
    ),
    Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
    VatNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type CompanyEntitySchema = Schema.Schema.Type<typeof CompanyEntitySchema>

export const ContractualRelationshipSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    ContractReference: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['autre contrat'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ContractualRelationshipSchema = Schema.Schema.Type<typeof ContractualRelationshipSchema>

export const ContractualDocumentSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
    ),
    Reference: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] })),
    StartDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181128'] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ContractualDocumentSchema = Schema.Schema.Type<typeof ContractualDocumentSchema>

export const CorporateTaxDeclarationSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type CorporateTaxDeclarationSchema = Schema.Schema.Type<typeof CorporateTaxDeclarationSchema>

export const CustomerSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    CustomerNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type CustomerSchema = Schema.Schema.Type<typeof CustomerSchema>

export const EmployeeSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
    EmployeeNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
    ),
    Function: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['commercial'] })),
    PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    SSNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type EmployeeSchema = Schema.Schema.Type<typeof EmployeeSchema>

export const EmployerSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    EmployeeNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
    ),
    Function: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['commercial'] })),
    SSNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type EmployerSchema = Schema.Schema.Type<typeof EmployerSchema>

export const ExchangeSchema = FolderSchema

export type ExchangeSchema = Schema.Schema.Type<typeof ExchangeSchema>

export const ExpenseProofSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Account: Schema.optionalKey(
      Schema.Literals(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']).annotate({
        jsonSchemaExamples: ['CAB'],
      }),
    ),
    ArchivalDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20211231] })),
    ExpenseDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
    InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
    Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
    Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
    Status: Schema.optionalKey(
      Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
    ),
    VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ExpenseProofSchema = Schema.Schema.Type<typeof ExpenseProofSchema>

export const ExpenseReportSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
    ExpenseDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
    InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
    ProcessingDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
    ),
    VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ExpenseReportSchema = Schema.Schema.Type<typeof ExpenseReportSchema>

export const FollowUpSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    ClientManagement: Schema.optionalKey(Schema.Literals(['manager', 'adn', 'null'])),
    Invitation: Schema.optionalKey(
      Schema.Struct({
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['salarié invité'] }),
        ),
        PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190203'] })),
        Status: Schema.optionalKey(
          Schema.NullOr(
            Schema.Literals([
              'on',
              'refused',
              'accepted',
              'finished',
              'expired',
              'waiting for validation',
            ]),
          ).annotate({ jsonSchemaExamples: ['accepted'] }),
        ),
      }),
    ),
    Player: Schema.optionalKey(
      Schema.Literals(['guest', 'manager', 'collaborator', 'owner', 'assistant']).annotate({
        jsonSchemaExamples: ['manager'],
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type FollowUpSchema = Schema.Schema.Type<typeof FollowUpSchema>

export const GroupSchema = Schema.Struct({
  EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
})

export type GroupSchema = Schema.Schema.Type<typeof GroupSchema>

export const GuestInSpaceSchema = Schema.Struct({
  ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
  Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first invitation'] })),
  Contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
  Folders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] })),
        Right: Schema.optionalKey(
          Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
        ),
      }),
    ),
  ),
  GroupIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] })),
  ),
  IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  MemberId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PAIHIHFA79TFA'] })),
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
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
  Signature: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] })),
  Subject: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
  ),
})

export type GuestInSpaceSchema = Schema.Schema.Type<typeof GuestInSpaceSchema>

export const InsuranceSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    CustomerNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['assurance civile'] }),
    ),
    PolicyNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type InsuranceSchema = Schema.Schema.Type<typeof InsuranceSchema>

export const InvitationSchema = Schema.Struct({
  ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
  CodeMethod: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1234'] })),
        Type: Schema.optionalKey(Schema.Literal('manual')),
      }),
      Schema.Struct({
        Month: Schema.optionalKey(Schema.String),
        Type: Schema.optionalKey(Schema.Literal('payslip')),
      }),
      Schema.Struct({ Type: Schema.optionalKey(Schema.Literal('SMS')) }),
    ]),
  ),
  EmployeeAccess: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  Folders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] })),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Social'] })),
        Right: Schema.optionalKey(
          Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
        ),
      }),
    ),
  ),
  GroupIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] })),
  ),
  Groups: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20230202'] })),
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] })),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Groupe'] })),
      }),
    ),
  ),
  IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  LinkMethod: Schema.optionalKey(
    Schema.Struct({
      Type: Schema.optionalKey(
        Schema.Literals(['Postal', 'Email']).annotate({ jsonSchemaExamples: ['Postal'] }),
      ),
    }),
  ),
  Player: Schema.optionalKey(
    Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
      jsonSchemaExamples: ['guest'],
    }),
  ),
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
  Status: Schema.optionalKey(
    Schema.Literals([
      'sent',
      'accepted',
      'refused',
      'expired',
      'finished',
      'waiting for validation',
      'waiting for password and userid',
      'waiting for login',
      'not sent',
      'waiting for invitation',
    ]).annotate({ jsonSchemaExamples: ['accepted'] }),
  ),
})

export type InvitationSchema = Schema.Schema.Type<typeof InvitationSchema>

export const InvitationPersonSchema = Schema.Struct({
  PersonId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PAIHIHFA79TFA'] })),
})

export type InvitationPersonSchema = Schema.Schema.Type<typeof InvitationPersonSchema>

export const InvoiceSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    AccountedOn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20201231] })),
    BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
    DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
    InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
    InvoiceDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
    Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] })),
    PaymentDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190131] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type InvoiceSchema = Schema.Schema.Type<typeof InvoiceSchema>

export const LegalSchema = Schema.Struct({
  IdentificationNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['548'] })),
  RegistrationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325'] }),
  ),
  RegistrationNumber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
  ),
  VATNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123'] })),
})

export type LegalSchema = Schema.Schema.Type<typeof LegalSchema>

export const LoanSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    Amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
    ),
    DueAmount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1000.6] }),
    ),
    MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
    Rate: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [2.5] }),
    ),
    TotalCost: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [10200] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type LoanSchema = Schema.Schema.Type<typeof LoanSchema>

export const MessageSchema = Schema.Struct({
  Author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PKPOFJA7655TFA'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Level: Schema.optionalKey(
    Schema.Literals(['confidential', 'regular']).annotate({ jsonSchemaExamples: ['confidential'] }),
  ),
  MessageDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  ModificationAuthor: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['P8Y80FAVUV24'] }),
  ),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Text: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
  ),
})

export type MessageSchema = Schema.Schema.Type<typeof MessageSchema>

export const ModifyCollectSchema = Schema.Struct({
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
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
})

export type ModifyCollectSchema = Schema.Schema.Type<typeof ModifyCollectSchema>

export const ModifyInvitationSchema = Schema.Struct({
  ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
  Folders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] })),
        Right: Schema.optionalKey(
          Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
        ),
      }),
    ),
  ),
  GroupIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] })),
  ),
  IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  Player: Schema.optionalKey(
    Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
      jsonSchemaExamples: ['guest'],
    }),
  ),
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
})

export type ModifyInvitationSchema = Schema.Schema.Type<typeof ModifyInvitationSchema>

export const OtherTaxSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [132.63] }),
    ),
    DeclarationDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
    ),
    Reference: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type OtherTaxSchema = Schema.Schema.Type<typeof OtherTaxSchema>

export const PasswordSchema = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
  ),
  Designation: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
  ),
  Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
  Link: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://www.google.fr'] }),
  ),
  Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
})

export type PasswordSchema = Schema.Schema.Type<typeof PasswordSchema>

export const PaySlipSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type PaySlipSchema = Schema.Schema.Type<typeof PaySlipSchema>

export const PayrollSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type PayrollSchema = Schema.Schema.Type<typeof PayrollSchema>

export const PersonSchema = (() => {
  const M0 = LegalEntitySchema
  const M1 = Schema.Struct({
    Address: Schema.optionalKey(
      Schema.Struct({
        City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
        Complement: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
        ),
        Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['France'] })),
        Street: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
        ),
        ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['75001'] })),
      }),
    ),
    Birth: Schema.optionalKey(
      Schema.Struct({
        Date: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
        ),
        Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
      }),
    ),
    Email: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
    ),
    FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] })),
    Function: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['employee', 'provider']] }),
    ),
    MemberId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1A6FD090A'] })),
    Mobile: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] })),
    Sex: Schema.optionalKey(
      Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
    ),
    Validated: Schema.optionalKey(
      Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type PersonSchema = Schema.Schema.Type<typeof PersonSchema>

export const PortfolioSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['My Portfolio'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type PortfolioSchema = Schema.Schema.Type<typeof PortfolioSchema>

export const ProfessionalPropertiesSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] })),
    DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
    DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
    ),
    Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ProfessionalPropertiesSchema = Schema.Schema.Type<typeof ProfessionalPropertiesSchema>

export const ProfessionalVehicleSchema = (() => {
  const M0 = ProfessionalPropertiesSchema
  const M1 = Schema.Struct({
    Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
    CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
    RegistrationDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
    ),
    RegistrationNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
    ),
    Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ProfessionalVehicleSchema = Schema.Schema.Type<typeof ProfessionalVehicleSchema>

export const ProviderSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    About: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier fournisseur </b>'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['fournisseur pièces détachées'] }),
    ),
    ProviderNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ProviderSchema = Schema.Schema.Type<typeof ProviderSchema>

export const SectionSchema = Schema.Struct({
  Keywords: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] })),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Journal'] })),
  State: Schema.optionalKey(
    Schema.Literals(['folded', 'unfolded', 'hidden']).annotate({ jsonSchemaExamples: ['folded'] }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      'about',
      'notes',
      'documents',
      'tasks',
      'codes',
      'subfolders',
      'contacts',
      'any other specific type',
    ]).annotate({ jsonSchemaExamples: ['notes'] }),
  ),
})

export type SectionSchema = Schema.Schema.Type<typeof SectionSchema>

export const SessionSchema = Schema.Struct({
  MemberId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['PIFIAJHNFA972BUBF'] }),
  ),
  Scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['collaborator'] })),
})

export type SessionSchema = Schema.Schema.Type<typeof SessionSchema>

export const SocialContractSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    ContractDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190202'] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SocialContractSchema = Schema.Schema.Type<typeof SocialContractSchema>

export const SocialDeclarationSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [132.63] }),
    ),
    DeclarationDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SocialDeclarationSchema = Schema.Schema.Type<typeof SocialDeclarationSchema>

export const SocialRegimeSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    About: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier fournisseur </b>'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['fournisseur pièces détachées'] }),
    ),
    Periodicity: Schema.optionalKey(
      Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
        jsonSchemaExamples: ['monthly'],
      }),
    ),
    Type: Schema.optionalKey(
      Schema.Literals(['mandatory', 'optional', 'null']).annotate({
        jsonSchemaExamples: ['mandatory'],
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SocialRegimeSchema = Schema.Schema.Type<typeof SocialRegimeSchema>

export const SpaceSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
  Logo: Schema.optionalKey(
    Schema.Struct({
      Content64Encoded: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['PHNUOAFAFOPFAF'] }),
      ),
      Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
    }),
  ),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] })),
  Type: Schema.optionalKey(
    Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
      jsonSchemaExamples: ['company'],
    }),
  ),
})

export type SpaceSchema = Schema.Schema.Type<typeof SpaceSchema>

export const SpacesInvoicingSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    InvoiceNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A123'] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SpacesInvoicingSchema = Schema.Schema.Type<typeof SpacesInvoicingSchema>

export const TaxContractSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Comment: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
    ),
    Designation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['année 2019'] })),
    End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
    Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20171231'] })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type TaxContractSchema = Schema.Schema.Type<typeof TaxContractSchema>

export const TriggerSchema = Schema.Struct({
  Date: Schema.optionalKey(Schema.String),
  Event: Schema.optionalKey(Schema.Literals(['person', 'collect', 'document'])),
})

export type TriggerSchema = Schema.Schema.Type<typeof TriggerSchema>

export const VATDeclarationSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type VATDeclarationSchema = Schema.Schema.Type<typeof VATDeclarationSchema>
