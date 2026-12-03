import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const AddressPartialSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({
      description: 'ISO 3166-1 alpha-2 country code, for example DE',
      jsonSchemaExamples: ['US'],
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description: 'The locality/city. For example, Mountain View.',
      jsonSchemaExamples: ['Mountain View'],
    }),
  ),
  post_office_box_number: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'The post office box number for PO box addresses.',
      jsonSchemaExamples: ['2335232'],
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ).annotate({ description: 'A postal code. For example, 9404', jsonSchemaExamples: ['9409'] }),
  ),
  region: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({ description: 'The region. For example, CA', jsonSchemaExamples: ['CA'] }),
  ),
  street_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'The street address. For example, 1600 Amphitheatre Pkwy.',
      jsonSchemaExamples: ['1600 Amphitheatre Pkwy.'],
    }),
  ),
}).annotate({ description: '' })

export type AddressPartialSchema = Schema.Schema.Type<typeof AddressPartialSchema>

export const AddressSchema = (() => {
  const M0 = AddressPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['country', 'locality', 'postal_code', 'street_address'].every((key) => key in input),
    ),
  )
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

export type AddressSchema = Schema.Schema.Type<typeof AddressSchema>

export const BillingInformationPartialSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'Name of the organisation receiving invoices.\n',
      jsonSchemaExamples: ['Moonoc Network Services LLS.'],
    }),
  ),
  vat_number: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ),
    ).annotate({
      description: 'Value-added tax number, required for\neuropean reverse charge system.\n',
      jsonSchemaExamples: ['UK2300000042'],
    }),
  ),
}).annotate({
  description:
    'Optional information required for issuing invoices.\nOnly accounts with `billing_information` present can be used\nas a `billing_account`.',
})

export type BillingInformationPartialSchema = Schema.Schema.Type<
  typeof BillingInformationPartialSchema
>

export const BillingInformationSchema = (() => {
  const M0 = BillingInformationPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['name', 'address'].every((key) => key in input)))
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

export type BillingInformationSchema = Schema.Schema.Type<typeof BillingInformationSchema>

export const StatusPartialSchema = Schema.Struct({
  attrs: Schema.optionalKey(Schema.Struct({})),
  message: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(7),
    ).annotate({
      description:
        'We are using syslog severity levels: 0 = Emergency,\n1 = Alert, 2 = Critical, 3 = Error, 4 = Warning,\n5 = Notice, 6 = Informational, 7 = Debug.\n',
      jsonSchemaExamples: [2],
    }),
  ),
  tag: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'Status Message' })

export type StatusPartialSchema = Schema.Schema.Type<typeof StatusPartialSchema>

export const StatusSchema = (() => {
  const M0 = StatusPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['severity', 'tag', 'message', 'attrs', 'timestamp'].every((key) => key in input),
    ),
  )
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

export type StatusSchema = Schema.Schema.Type<typeof StatusSchema>

export const AccountPartialSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  billing_information: Schema.optionalKey(BillingInformationSchema),
  discoverable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
  }),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  legal_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description:
        "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
      jsonSchemaExamples: ['Moon Network Services LLS.'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
      jsonSchemaExamples: ['IX:Account:231'],
    }),
  ),
  metro_area_network_presence: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
      jsonSchemaExamples: [['14021', '12939']],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
      jsonSchemaExamples: ['Moonpeer Inc.'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
}).annotate({ description: 'Account' })

export type AccountPartialSchema = Schema.Schema.Type<typeof AccountPartialSchema>

export const AccountSchema = (() => {
  const M0 = AccountPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['state', 'name', 'metro_area_network_presence', 'id'].every((key) => key in input),
    ),
  )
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

export type AccountSchema = Schema.Schema.Type<typeof AccountSchema>

export const AccountRequestPartialSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  billing_information: Schema.optionalKey(BillingInformationSchema),
  discoverable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
  }),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  legal_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description:
        "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
      jsonSchemaExamples: ['Moon Network Services LLS.'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
      jsonSchemaExamples: ['IX:Account:231'],
    }),
  ),
  metro_area_network_presence: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
      jsonSchemaExamples: [['14021', '12939']],
    }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
      jsonSchemaExamples: ['Moonpeer Inc.'],
    }),
  ),
}).annotate({ description: 'Account Request' })

export type AccountRequestPartialSchema = Schema.Schema.Type<typeof AccountRequestPartialSchema>

export const AccountRequestSchema = (() => {
  const M0 = AccountRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['name', 'address'].every((key) => key in input)))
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

export type AccountRequestSchema = Schema.Schema.Type<typeof AccountRequestSchema>

export const AccountUpdatePartialSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  billing_information: Schema.optionalKey(BillingInformationSchema),
  discoverable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
  }),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  legal_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description:
        "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
      jsonSchemaExamples: ['Moon Network Services LLS.'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
      jsonSchemaExamples: ['IX:Account:231'],
    }),
  ),
  metro_area_network_presence: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
      jsonSchemaExamples: [['14021', '12939']],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
      jsonSchemaExamples: ['Moonpeer Inc.'],
    }),
  ),
}).annotate({ description: 'Account Update Request' })

export type AccountUpdatePartialSchema = Schema.Schema.Type<typeof AccountUpdatePartialSchema>

export const AccountUpdateSchema = (() => {
  const M0 = AccountUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['name', 'metro_area_network_presence', 'address'].every((key) => key in input),
    ),
  )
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

export type AccountUpdateSchema = Schema.Schema.Type<typeof AccountUpdateSchema>

export const AllowMemberJoiningRulePartialSchema = Schema.Struct({
  capacity_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
    }),
  ),
  capacity_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Require an optional minimum capacity to join\nthe network service.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_service: Schema.optionalKey(Schema.String),
  type: Schema.String.annotate({ jsonSchemaExamples: ['allow'] }),
}).annotate({ description: 'A rule for members joining a private vlan' })

export type AllowMemberJoiningRulePartialSchema = Schema.Schema.Type<
  typeof AllowMemberJoiningRulePartialSchema
>

export const AllowMemberJoiningRuleSchema = (() => {
  const M0 = AllowMemberJoiningRulePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'id', 'network_service', 'type'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type AllowMemberJoiningRuleSchema = Schema.Schema.Type<typeof AllowMemberJoiningRuleSchema>

export const AllowMemberJoiningRuleRequestPartialSchema = Schema.Struct({
  capacity_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
    }),
  ),
  capacity_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Require an optional minimum capacity to join\nthe network service.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_service: Schema.optionalKey(Schema.String),
  type: Schema.String.annotate({ jsonSchemaExamples: ['allow'] }),
}).annotate({ description: 'A new vlan member joining rule' })

export type AllowMemberJoiningRuleRequestPartialSchema = Schema.Schema.Type<
  typeof AllowMemberJoiningRuleRequestPartialSchema
>

export const AllowMemberJoiningRuleRequestSchema = (() => {
  const M0 = AllowMemberJoiningRuleRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'network_service', 'type'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type AllowMemberJoiningRuleRequestSchema = Schema.Schema.Type<
  typeof AllowMemberJoiningRuleRequestSchema
>

export const AllowMemberJoiningRuleUpdatePartialSchema = Schema.Struct({
  capacity_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
    }),
  ),
  capacity_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Require an optional minimum capacity to join\nthe network service.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['allow'] }),
}).annotate({ description: 'A vlan member joining rule update' })

export type AllowMemberJoiningRuleUpdatePartialSchema = Schema.Schema.Type<
  typeof AllowMemberJoiningRuleUpdatePartialSchema
>

export const AllowMemberJoiningRuleUpdateSchema = (() => {
  const M0 = AllowMemberJoiningRuleUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'type'].every((key) => key in input),
    ),
  )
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

export type AllowMemberJoiningRuleUpdateSchema = Schema.Schema.Type<
  typeof AllowMemberJoiningRuleUpdateSchema
>

export const AuthTokenPartialSchema = Schema.Struct({
  access_token: Schema.optionalKey(Schema.String),
  refresh_token: Schema.optionalKey(Schema.String),
}).annotate({ description: 'AuthToken' })

export type AuthTokenPartialSchema = Schema.Schema.Type<typeof AuthTokenPartialSchema>

export const AuthTokenSchema = (() => {
  const M0 = AuthTokenPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => ['access_token', 'refresh_token'].every((key) => key in input)),
  )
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

export type AuthTokenSchema = Schema.Schema.Type<typeof AuthTokenSchema>

export const AuthTokenRequestPartialSchema = Schema.Struct({
  api_key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 16, {
        expected: 'a string of 16 characters',
      }),
    ),
  ),
  api_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 86, {
        expected: 'a string of 86 characters',
      }),
    ),
  ),
}).annotate({ description: 'AuthTokenRequest' })

export type AuthTokenRequestPartialSchema = Schema.Schema.Type<typeof AuthTokenRequestPartialSchema>

export const AuthTokenRequestSchema = (() => {
  const M0 = AuthTokenRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['api_key', 'api_secret'].every((key) => key in input)))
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

export type AuthTokenRequestSchema = Schema.Schema.Type<typeof AuthTokenRequestSchema>

export const CancelablePartialSchema = Schema.Struct({
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
}).annotate({ description: 'Service or config can be canceled' })

export type CancelablePartialSchema = Schema.Schema.Type<typeof CancelablePartialSchema>

export const CancelableSchema = (() => {
  const M0 = CancelablePartialSchema
  const M1 = Schema.Struct({})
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

export type CancelableSchema = Schema.Schema.Type<typeof CancelableSchema>

export const CancellationPolicyPartialSchema = Schema.Struct({
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.',
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'This field denotes the first possible cancellation\ndate of the service.',
    }),
  ),
}).annotate({ description: 'Cancellation Policy' })

export type CancellationPolicyPartialSchema = Schema.Schema.Type<
  typeof CancellationPolicyPartialSchema
>

export const CancellationPolicySchema = (() => {
  const M0 = CancellationPolicyPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => ['decommission_at', 'charged_until'].every((key) => key in input)),
  )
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

export type CancellationPolicySchema = Schema.Schema.Type<typeof CancellationPolicySchema>

export const CancellationRequestPartialSchema = Schema.Struct({
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'An optional date for scheduling the cancellation\nand service decommissioning.',
    }),
  ),
}).annotate({ description: 'Service Cancellation Request' })

export type CancellationRequestPartialSchema = Schema.Schema.Type<
  typeof CancellationRequestPartialSchema
>

export const CancellationRequestSchema = (() => {
  const M0 = CancellationRequestPartialSchema
  const M1 = Schema.Struct({})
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

export type CancellationRequestSchema = Schema.Schema.Type<typeof CancellationRequestSchema>

export const CloudNetworkProductOfferingPartialSchema = Schema.Struct({
  bandwidth_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
    }),
  ),
  bandwidth_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When configuring access to the network service, at least\nthis `capacity` must be provided.',
    }),
  ),
  delivery_method: Schema.optionalKey(
    Schema.Literals(['dedicated', 'shared']).annotate({
      description: 'The exchange delivers the service over a `shared` or `dedicated` NNI.',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  diversity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
    }),
  ),
  downgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na lower bandwidth.',
    }),
  ),
  handover_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      jsonSchemaExamples: ['met:29381993:NYC'],
    }),
  ),
  handover_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      jsonSchemaExamples: ['191239810'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 160, {
        expected: 'a string of at most 160 characters',
      }),
    ).annotate({ description: 'Name of the product' }),
  ),
  physical_port_speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
    }),
  ),
  provider_vlans: Schema.optionalKey(
    Schema.Literals(['single', 'multi']).annotate({
      description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.Literals(['connection', 'demarc', 'network_service', 'network_service_config']).annotate(
      {
        description: 'The resource type refers to an ix-api resource.\n',
        jsonSchemaExamples: ['network_service'],
      },
    ),
  ),
  service_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      jsonSchemaExamples: ['met:213913485:LON'],
    }),
  ),
  service_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      jsonSchemaExamples: ['9123843'],
    }),
  ),
  service_provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the provider providing the service.\n',
      jsonSchemaExamples: ['AWS'],
    }),
  ),
  service_provider_pop: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ),
    ).annotate({
      description: 'The datacenter description of the partner NNI to the\nservice provider.\n',
      jsonSchemaExamples: ['INX6'],
    }),
  ),
  service_provider_region: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The service provider offers the network service for a\nspecific region.\n',
      jsonSchemaExamples: ['eu-central-1'],
    }),
  ),
  service_provider_workflow: Schema.optionalKey(
    Schema.Literals(['exchange_first', 'provider_first']).annotate({
      description:
        'When the workflow is `provider_first` the subscriber creates\na circuit with the cloud provider and provides a `cloud_key` for filtering\nthe product-offerings.\n\nIf the workflow is `exchange_first` the IX will create\nthe cloud circuit on the provider side.\n',
      jsonSchemaExamples: ['exchange_first'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['cloud_vc'] }),
  upgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na higher bandwidth.',
    }),
  ),
}).annotate({ description: 'Cloud Network Product Offering' })

export type CloudNetworkProductOfferingPartialSchema = Schema.Schema.Type<
  typeof CloudNetworkProductOfferingPartialSchema
>

export const CloudNetworkProductOfferingSchema = (() => {
  const M0 = CloudNetworkProductOfferingPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'service_provider_region',
        'service_provider_pop',
        'service_provider_workflow',
        'delivery_method',
        'diversity',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type CloudNetworkProductOfferingSchema = Schema.Schema.Type<
  typeof CloudNetworkProductOfferingSchema
>

export const CloudNetworkServicePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
    }),
  ),
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  cloud_key: Schema.optionalKey(Schema.String),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  diversity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Same value as the corresponding `ProductOffering`.\n\nThe service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\n\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  nsc_required_contact_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
      readOnly: true,
    }),
  ),
  product_offering: Schema.optionalKey(Schema.String),
  provider_ref: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For a cloud network service with the exchange first\nworkflow, the `provider_ref` will be a reference\nto a resource of the cloud provider. (E.g. the UUID of\na virtual circuit.)\n\nThe `provider_ref` is managed by the exchange and its\nmeaning may vary between different cloud services.\n',
      jsonSchemaExamples: ['331050d5-76fb-498b-b72a-248520278fbd'],
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['cloud_vc'] }),
}).annotate({ description: 'Cloud Network Service' })

export type CloudNetworkServicePartialSchema = Schema.Schema.Type<
  typeof CloudNetworkServicePartialSchema
>

export const CloudNetworkServiceSchema = (() => {
  const M0 = CloudNetworkServicePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'cloud_key',
        'diversity',
        'provider_ref',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type CloudNetworkServiceSchema = Schema.Schema.Type<typeof CloudNetworkServiceSchema>

export const VLanConfigDot1QPartialSchema = Schema.Struct({
  vlan: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4094),
    ).annotate({ description: 'A VLAN tag\n', jsonSchemaExamples: [23] }),
  ),
  vlan_ethertype: Schema.Literals(['0x8100', '0x88a8', '0x9100'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('0x8100')))
    .annotate({ description: 'The ethertype of the vlan in hexadecimal notation.' }),
  vlan_type: Schema.String.annotate({ jsonSchemaExamples: ['dot1q'] }),
}).annotate({ description: 'A Dot1Q vlan configuration' })

export type VLanConfigDot1QPartialSchema = Schema.Schema.Type<typeof VLanConfigDot1QPartialSchema>

export const VLanConfigDot1QSchema = (() => {
  const M0 = VLanConfigDot1QPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['vlan', 'vlan_type'].every((key) => key in input)))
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

export type VLanConfigDot1QSchema = Schema.Schema.Type<typeof VLanConfigDot1QSchema>

export const VLanConfigQinQPartialSchema = Schema.Struct({
  inner_vlan: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4094),
    ).annotate({ description: 'The inner VLAN id.\n', jsonSchemaExamples: [200] }),
  ),
  outer_vlan: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4094),
    ).annotate({ description: 'The outer VLAN id.\n', jsonSchemaExamples: [200] }),
  ),
  outer_vlan_ethertype: Schema.Literals(['0x8100', '0x88a8', '0x9100'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('0x8100')))
    .annotate({ description: 'The ethertype of the outer tag in hexadecimal notation.' }),
  vlan_type: Schema.String.annotate({ jsonSchemaExamples: ['dot1q'] }),
}).annotate({ description: 'A QinQ vlan configuration' })

export type VLanConfigQinQPartialSchema = Schema.Schema.Type<typeof VLanConfigQinQPartialSchema>

export const VLanConfigQinQSchema = (() => {
  const M0 = VLanConfigQinQPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['outer_vlan', 'inner_vlan', 'vlan_type'].every((key) => key in input),
    ),
  )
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

export type VLanConfigQinQSchema = Schema.Schema.Type<typeof VLanConfigQinQSchema>

export const VLanConfigPortPartialSchema = Schema.Struct({
  vlan_type: Schema.String.annotate({ jsonSchemaExamples: ['port'] }),
}).annotate({ description: 'A Port vlan configuration' })

export type VLanConfigPortPartialSchema = Schema.Schema.Type<typeof VLanConfigPortPartialSchema>

export const VLanConfigPortSchema = (() => {
  const M0 = VLanConfigPortPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['vlan_type'].every((key) => key in input)))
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

export type VLanConfigPortSchema = Schema.Schema.Type<typeof VLanConfigPortSchema>

export const VlanConfigSchema = Schema.Union([
  (() => {
    const M0 = VLanConfigDot1QSchema
    const M1 = Schema.Struct({ vlan_type: Schema.Literal('dot1q') })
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
  })(),
  (() => {
    const M0 = VLanConfigQinQSchema
    const M1 = Schema.Struct({ vlan_type: Schema.Literal('qinq') })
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
  })(),
  (() => {
    const M0 = VLanConfigPortSchema
    const M1 = Schema.Struct({ vlan_type: Schema.Literal('port') })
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
  })(),
]).annotate({
  description:
    'The vlan configuration defines how the service\nis made available on the connection.',
})

export type VlanConfigSchema = Schema.Schema.Type<typeof VlanConfigSchema>

export const CloudNetworkServiceConfigPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  cloud_vlan: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(4094),
      ),
    ).annotate({
      description:
        'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  handover: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
      jsonSchemaExamples: [1],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the configured network service.' }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['cloud_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'Cloud Network Service Config' })

export type CloudNetworkServiceConfigPartialSchema = Schema.Schema.Type<
  typeof CloudNetworkServiceConfigPartialSchema
>

export const CloudNetworkServiceConfigSchema = (() => {
  const M0 = CloudNetworkServiceConfigPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'handover',
        'cloud_vlan',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type CloudNetworkServiceConfigSchema = Schema.Schema.Type<
  typeof CloudNetworkServiceConfigSchema
>

export const CloudNetworkServiceConfigRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  cloud_vlan: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(4094),
      ),
    ).annotate({
      description:
        'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  handover: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
      jsonSchemaExamples: [1],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the `NetworkService` to configure.' }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['cloud_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'Cloud Network Service Config Request' })

export type CloudNetworkServiceConfigRequestPartialSchema = Schema.Schema.Type<
  typeof CloudNetworkServiceConfigRequestPartialSchema
>

export const CloudNetworkServiceConfigRequestSchema = (() => {
  const M0 = CloudNetworkServiceConfigRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'handover',
        'cloud_vlan',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type CloudNetworkServiceConfigRequestSchema = Schema.Schema.Type<
  typeof CloudNetworkServiceConfigRequestSchema
>

export const CloudNetworkServiceConfigUpdatePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  cloud_vlan: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(4094),
      ),
    ).annotate({
      description:
        'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  handover: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
      jsonSchemaExamples: [1],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['cloud_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'Cloud Network Service Config Update' })

export type CloudNetworkServiceConfigUpdatePartialSchema = Schema.Schema.Type<
  typeof CloudNetworkServiceConfigUpdatePartialSchema
>

export const CloudNetworkServiceConfigUpdateSchema = (() => {
  const M0 = CloudNetworkServiceConfigUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'handover',
        'cloud_vlan',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type CloudNetworkServiceConfigUpdateSchema = Schema.Schema.Type<
  typeof CloudNetworkServiceConfigUpdateSchema
>

export const CloudNetworkServiceRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
    }),
  ),
  cloud_key: Schema.optionalKey(Schema.String),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  product_offering: Schema.optionalKey(Schema.String),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['cloud_vc'] }),
}).annotate({ description: 'Cloud Network Service Request' })

export type CloudNetworkServiceRequestPartialSchema = Schema.Schema.Type<
  typeof CloudNetworkServiceRequestPartialSchema
>

export const CloudNetworkServiceRequestSchema = (() => {
  const M0 = CloudNetworkServiceRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'cloud_key',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type CloudNetworkServiceRequestSchema = Schema.Schema.Type<
  typeof CloudNetworkServiceRequestSchema
>

export const ConnectionPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  lacp_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['slow', 'fast'])).annotate({
      description:
        'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
      jsonSchemaExamples: ['slow'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone']).annotate({
      description:
        'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
      jsonSchemaExamples: ['lag_lacp'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  outer_vlan_ethertypes: Schema.Array(
    Schema.Literals(['0x8100', '0x88a8', '0x9100']).pipe(
      Schema.withDecodingDefault(Effect.succeed('0x8100')),
    ),
  ).annotate({
    description: 'The ethertype of the outer tag in hexadecimal notation.\n',
    jsonSchemaExamples: [['0x8100']],
  }),
  ports: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'References to the port belonging to this connection. Typically\nall ports within one connection are distributed over the same\ndevice.\n',
      jsonSchemaExamples: [['ID23', '42', '5']],
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
      jsonSchemaExamples: [20000],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  vlan_types: Schema.optionalKey(
    Schema.Array(Schema.Literals(['port', 'dot1q', 'qinq'])).annotate({
      description: 'A list of vlan config types you can configure using\nthis connection.',
    }),
  ),
}).annotate({ description: 'Connection' })

export type ConnectionPartialSchema = Schema.Schema.Type<typeof ConnectionPartialSchema>

export const ConnectionSchema = (() => {
  const M0 = ConnectionPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'mode',
        'id',
        'name',
        'vlan_types',
        'outer_vlan_ethertypes',
      ].every((key) => key in input),
    ),
  )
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

export type ConnectionSchema = Schema.Schema.Type<typeof ConnectionSchema>

export const ConnectionRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  lacp_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['slow', 'fast'])).annotate({
      description:
        'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
      jsonSchemaExamples: ['slow'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone']).annotate({
      description:
        'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
      jsonSchemaExamples: ['lag_lacp'],
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
      jsonSchemaExamples: [20000],
    }),
  ),
}).annotate({ description: 'Connection Request' })

export type ConnectionRequestPartialSchema = Schema.Schema.Type<
  typeof ConnectionRequestPartialSchema
>

export const ConnectionRequestSchema = (() => {
  const M0 = ConnectionRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'mode',
      ].every((key) => key in input),
    ),
  )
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

export type ConnectionRequestSchema = Schema.Schema.Type<typeof ConnectionRequestSchema>

export const ConnectionUpdatePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  lacp_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['slow', 'fast'])).annotate({
      description:
        'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
      jsonSchemaExamples: ['slow'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone']).annotate({
      description:
        'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
      jsonSchemaExamples: ['lag_lacp'],
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
      jsonSchemaExamples: [20000],
    }),
  ),
}).annotate({ description: 'Connection Update' })

export type ConnectionUpdatePartialSchema = Schema.Schema.Type<typeof ConnectionUpdatePartialSchema>

export const ConnectionUpdateSchema = (() => {
  const M0 = ConnectionUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'mode',
      ].every((key) => key in input),
    ),
  )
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

export type ConnectionUpdateSchema = Schema.Schema.Type<typeof ConnectionUpdateSchema>

export const ConsumablePartialSchema = Schema.Struct({
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
}).annotate({ description: 'Consumable' })

export type ConsumablePartialSchema = Schema.Schema.Type<typeof ConsumablePartialSchema>

export const ConsumableSchema = (() => {
  const M0 = ConsumablePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['consuming_account'].every((key) => key in input)))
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

export type ConsumableSchema = Schema.Schema.Type<typeof ConsumableSchema>

export const ContactPartialSchema = Schema.Struct({
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'The email of the legal company entity.\n',
      jsonSchemaExamples: ['info@moon-peer.net'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'A name of a person or an organisation',
      jsonSchemaExamples: ['Some A. Name'],
    }),
  ),
  telephone: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
    ).annotate({
      description: 'The telephone number in E.164 Phone Number Formatting',
      jsonSchemaExamples: ['+442071838750'],
    }),
  ),
}).annotate({ description: 'Contact' })

export type ContactPartialSchema = Schema.Schema.Type<typeof ContactPartialSchema>

export const ContactSchema = (() => {
  const M0 = ContactPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'id'].every((key) => key in input),
    ),
  )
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

export type ContactSchema = Schema.Schema.Type<typeof ContactSchema>

export const ContactRequestPartialSchema = Schema.Struct({
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'The email of the legal company entity.\n',
      jsonSchemaExamples: ['info@moon-peer.net'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'A name of a person or an organisation',
      jsonSchemaExamples: ['Some A. Name'],
    }),
  ),
  telephone: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
    ).annotate({
      description: 'The telephone number in E.164 Phone Number Formatting',
      jsonSchemaExamples: ['+442071838750'],
    }),
  ),
}).annotate({ description: 'A contact creation request' })

export type ContactRequestPartialSchema = Schema.Schema.Type<typeof ContactRequestPartialSchema>

export const ContactRequestSchema = (() => {
  const M0 = ContactRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account'].every((key) => key in input),
    ),
  )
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

export type ContactRequestSchema = Schema.Schema.Type<typeof ContactRequestSchema>

export const ContactUpdatePartialSchema = Schema.Struct({
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'The email of the legal company entity.\n',
      jsonSchemaExamples: ['info@moon-peer.net'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'A name of a person or an organisation',
      jsonSchemaExamples: ['Some A. Name'],
    }),
  ),
  telephone: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
    ).annotate({
      description: 'The telephone number in E.164 Phone Number Formatting',
      jsonSchemaExamples: ['+442071838750'],
    }),
  ),
}).annotate({ description: 'A contact update' })

export type ContactUpdatePartialSchema = Schema.Schema.Type<typeof ContactUpdatePartialSchema>

export const ContactUpdateSchema = (() => {
  const M0 = ContactUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account'].every((key) => key in input),
    ),
  )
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

export type ContactUpdateSchema = Schema.Schema.Type<typeof ContactUpdateSchema>

export const ContactablePartialSchema = Schema.Struct({
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
}).annotate({ description: 'Contactable' })

export type ContactablePartialSchema = Schema.Schema.Type<typeof ContactablePartialSchema>

export const ContactableSchema = (() => {
  const M0 = ContactablePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['role_assignments'].every((key) => key in input)))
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

export type ContactableSchema = Schema.Schema.Type<typeof ContactableSchema>

export const DenyMemberJoiningRulePartialSchema = Schema.Struct({
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_service: Schema.optionalKey(Schema.String),
  type: Schema.String.annotate({ jsonSchemaExamples: ['deny'] }),
}).annotate({ description: 'A rule for members joining a private vlan' })

export type DenyMemberJoiningRulePartialSchema = Schema.Schema.Type<
  typeof DenyMemberJoiningRulePartialSchema
>

export const DenyMemberJoiningRuleSchema = (() => {
  const M0 = DenyMemberJoiningRulePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'id', 'network_service', 'type'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type DenyMemberJoiningRuleSchema = Schema.Schema.Type<typeof DenyMemberJoiningRuleSchema>

export const DenyMemberJoiningRuleRequestPartialSchema = Schema.Struct({
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_service: Schema.optionalKey(Schema.String),
  type: Schema.String.annotate({ jsonSchemaExamples: ['deny'] }),
}).annotate({ description: 'A new vlan member joining rule' })

export type DenyMemberJoiningRuleRequestPartialSchema = Schema.Schema.Type<
  typeof DenyMemberJoiningRuleRequestPartialSchema
>

export const DenyMemberJoiningRuleRequestSchema = (() => {
  const M0 = DenyMemberJoiningRuleRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'network_service', 'type'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type DenyMemberJoiningRuleRequestSchema = Schema.Schema.Type<
  typeof DenyMemberJoiningRuleRequestSchema
>

export const DenyMemberJoiningRuleUpdatePartialSchema = Schema.Struct({
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['deny'] }),
}).annotate({ description: 'A vlan member joining rule update' })

export type DenyMemberJoiningRuleUpdatePartialSchema = Schema.Schema.Type<
  typeof DenyMemberJoiningRuleUpdatePartialSchema
>

export const DenyMemberJoiningRuleUpdateSchema = (() => {
  const M0 = DenyMemberJoiningRuleUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'type'].every((key) => key in input),
    ),
  )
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

export type DenyMemberJoiningRuleUpdateSchema = Schema.Schema.Type<
  typeof DenyMemberJoiningRuleUpdateSchema
>

export const DeviceCapabilityPartialSchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description: 'Count of available ports on device\n',
      jsonSchemaExamples: [23],
      readOnly: true,
    }),
  ),
  max_lag: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ).annotate({
      description: 'Maximum count of ports which can be bundled to a max_lag',
      jsonSchemaExamples: [8],
      readOnly: true,
    }),
  ),
  media_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'The media type of the port (e.g. 1000BASE-LX, 10GBASE-LR, ...)\n',
      jsonSchemaExamples: ['1000BASE-LX'],
      readOnly: true,
    }),
  ),
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Speed of port in Mbit/s\n',
      jsonSchemaExamples: [1000],
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Device Capability' })

export type DeviceCapabilityPartialSchema = Schema.Schema.Type<typeof DeviceCapabilityPartialSchema>

export const DeviceCapabilitySchema = (() => {
  const M0 = DeviceCapabilityPartialSchema
  const M1 = Schema.Struct({})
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

export type DeviceCapabilitySchema = Schema.Schema.Type<typeof DeviceCapabilitySchema>

export const DevicePartialSchema = Schema.Struct({
  capabilities: Schema.optionalKey(Schema.Array(DeviceCapabilitySchema)),
  facility: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the facility where the device\nis physically based.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 180, {
        expected: 'a string of at most 180 characters',
      }),
    ).annotate({
      description: 'Name of the device\n',
      jsonSchemaExamples: ['edge2.moon.space-ix.net'],
    }),
  ),
  pop: Schema.optionalKey(
    Schema.String.annotate({ description: 'The `PointOfPresence` the device is in.' }),
  ),
}).annotate({ description: 'Device' })

export type DevicePartialSchema = Schema.Schema.Type<typeof DevicePartialSchema>

export const DeviceSchema = (() => {
  const M0 = DevicePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['name', 'pop', 'id'].every((key) => key in input)))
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

export type DeviceSchema = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceConnectionPartialSchema = Schema.Struct({
  capacity_max: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  connected_device: Schema.optionalKey(Schema.String),
  device: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
}).annotate({ description: 'Device Connection' })

export type DeviceConnectionPartialSchema = Schema.Schema.Type<typeof DeviceConnectionPartialSchema>

export const DeviceConnectionSchema = (() => {
  const M0 = DeviceConnectionPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['capacity_max', 'device', 'connected_device', 'id'].every((key) => key in input),
    ),
  )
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

export type DeviceConnectionSchema = Schema.Schema.Type<typeof DeviceConnectionSchema>

export const EventPartialSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  payload: Schema.optionalKey(Schema.Struct({})),
  serial: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Event' })

export type EventPartialSchema = Schema.Schema.Type<typeof EventPartialSchema>

export const EventSchema = (() => {
  const M0 = EventPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['serial', 'type', 'payload', 'timestamp'].every((key) => key in input),
    ),
  )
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

export type EventSchema = Schema.Schema.Type<typeof EventSchema>

export const ExchangeLanNetworkProductOfferingPartialSchema = Schema.Struct({
  bandwidth_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
    }),
  ),
  bandwidth_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When configuring access to the network service, at least\nthis `capacity` must be provided.',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  downgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na lower bandwidth.',
    }),
  ),
  exchange_lan_network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the exchange lan network service.' }),
  ),
  handover_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      jsonSchemaExamples: ['met:29381993:NYC'],
    }),
  ),
  handover_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      jsonSchemaExamples: ['191239810'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 160, {
        expected: 'a string of at most 160 characters',
      }),
    ).annotate({ description: 'Name of the product' }),
  ),
  physical_port_speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
    }),
  ),
  provider_vlans: Schema.optionalKey(
    Schema.Literals(['single', 'multi']).annotate({
      description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.Literals(['connection', 'demarc', 'network_service', 'network_service_config']).annotate(
      {
        description: 'The resource type refers to an ix-api resource.\n',
        jsonSchemaExamples: ['network_service'],
      },
    ),
  ),
  service_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      jsonSchemaExamples: ['met:213913485:LON'],
    }),
  ),
  service_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      jsonSchemaExamples: ['9123843'],
    }),
  ),
  service_provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the provider providing the service.\n',
      jsonSchemaExamples: ['AWS'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['exchange_lan'] }),
  upgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na higher bandwidth.',
    }),
  ),
}).annotate({ description: 'Exchange Lan Network Product Offering' })

export type ExchangeLanNetworkProductOfferingPartialSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkProductOfferingPartialSchema
>

export const ExchangeLanNetworkProductOfferingSchema = (() => {
  const M0 = ExchangeLanNetworkProductOfferingPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'exchange_lan_network_service',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type ExchangeLanNetworkProductOfferingSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkProductOfferingSchema
>

export const ExchangeLanNetworkServicePartialSchema = Schema.Struct({
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  ixfdb_ixid: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'id of ixfdb' }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork` where\nthe exchange lan network service is directly provided.\n\nSame as `service_metro_area_network` on the related\n`ProductOffering`.\n',
      jsonSchemaExamples: ['man:293225:LON2'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'Exchange-dependent service name, will be shown on the invoice.' }),
  ),
  network_features: Schema.optionalKey(Schema.Array(Schema.String)),
  nsc_required_contact_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
      readOnly: true,
    }),
  ),
  peeringdb_ixid: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'PeeringDB ixid' }),
  ),
  product_offering: Schema.optionalKey(
    Schema.String.annotate({ description: '*deprecation notice*' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  subnet_v4: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IPv4 subnet in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nCIDR notation.\n',
      jsonSchemaExamples: ['23.142.52.0/21'],
    }),
  ),
  subnet_v6: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IPv6 subnet in hexadecimal colon separated CIDR notation.\n',
      jsonSchemaExamples: ['2001:23:42::/48'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['exchange_lan'] }),
}).annotate({ description: 'Exchange Lan Network Service' })

export type ExchangeLanNetworkServicePartialSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkServicePartialSchema
>

export const ExchangeLanNetworkServiceSchema = (() => {
  const M0 = ExchangeLanNetworkServicePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'managing_account',
        'consuming_account',
        'name',
        'metro_area_network',
        'network_features',
        'subnet_v4',
        'subnet_v6',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type ExchangeLanNetworkServiceSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkServiceSchema
>

export const ExchangeLanNetworkServiceConfigPartialSchema = Schema.Struct({
  asns: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(4294967295n),
        ),
    ),
  ),
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
      readOnly: true,
    }),
  ),
  listed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The customer wants to be featured on the member list',
    }),
  ),
  macs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of mac-address IDs.' }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the configured network service.' }),
  ),
  product_offering: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['exchange_lan'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'Exchange Lan Network Service Config' })

export type ExchangeLanNetworkServiceConfigPartialSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkServiceConfigPartialSchema
>

export const ExchangeLanNetworkServiceConfigSchema = (() => {
  const M0 = ExchangeLanNetworkServiceConfigPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'asns',
        'listed',
        'product_offering',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type ExchangeLanNetworkServiceConfigSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkServiceConfigSchema
>

export const ExchangeLanNetworkServiceConfigRequestPartialSchema = Schema.Struct({
  asns: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(4294967295n),
        ),
    ),
  ),
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
      readOnly: true,
    }),
  ),
  listed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The customer wants to be featured on the member list',
    }),
  ),
  macs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of mac-address IDs.' }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the `NetworkService` to configure.' }),
  ),
  product_offering: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['exchange_lan'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'Exchange Lan Network Service Config Request' })

export type ExchangeLanNetworkServiceConfigRequestPartialSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkServiceConfigRequestPartialSchema
>

export const ExchangeLanNetworkServiceConfigRequestSchema = (() => {
  const M0 = ExchangeLanNetworkServiceConfigRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'asns',
        'listed',
        'product_offering',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type ExchangeLanNetworkServiceConfigRequestSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkServiceConfigRequestSchema
>

export const ExchangeLanNetworkServiceConfigUpdatePartialSchema = Schema.Struct({
  asns: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(4294967295n),
        ),
    ),
  ),
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
      readOnly: true,
    }),
  ),
  listed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The customer wants to be featured on the member list',
    }),
  ),
  macs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of mac-address IDs.' }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['exchange_lan'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'Exchange Lan Network Service Config Update' })

export type ExchangeLanNetworkServiceConfigUpdatePartialSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkServiceConfigUpdatePartialSchema
>

export const ExchangeLanNetworkServiceConfigUpdateSchema = (() => {
  const M0 = ExchangeLanNetworkServiceConfigUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'asns',
        'listed',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type ExchangeLanNetworkServiceConfigUpdateSchema = Schema.Schema.Type<
  typeof ExchangeLanNetworkServiceConfigUpdateSchema
>

export const ExternalReferencePartialSchema = Schema.Struct({
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
}).annotate({ description: 'External Reference' })

export type ExternalReferencePartialSchema = Schema.Schema.Type<
  typeof ExternalReferencePartialSchema
>

export const ExternalReferenceSchema = (() => {
  const M0 = ExternalReferencePartialSchema
  const M1 = Schema.Struct({})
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

export type ExternalReferenceSchema = Schema.Schema.Type<typeof ExternalReferenceSchema>

export const FacilityPartialSchema = Schema.Struct({
  address_country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({
      description: 'ISO 3166-1 alpha-2 country code, for example DE\n',
      jsonSchemaExamples: ['US'],
    }),
  ),
  address_locality: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'The locality/city. For example, Mountain View.',
      jsonSchemaExamples: ['Mountain View'],
    }),
  ),
  address_region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The region. For example, CA', jsonSchemaExamples: ['CA'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the `MetroArea` the DC is located in.\n',
      jsonSchemaExamples: ['met:93214980:BER'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'Name of the Datacenter as called by the operator\n',
      jsonSchemaExamples: ['Crater DC Moon 1'],
    }),
  ),
  organisation_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'Name of Datacenter operator\n',
      jsonSchemaExamples: ['Moon Datacenters'],
    }),
  ),
  peeringdb_facility_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description:
        '[PeeringDB](https://www.peeringdb.com) facitlity ID,\ncan be extracted from the url https://www.peeringdb.com/fac/$id\n',
      jsonSchemaExamples: [103],
    }),
  ),
  pops: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of pops in the `Facility`.' }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 18, {
        expected: 'a string of at most 18 characters',
      }),
    ).annotate({ description: 'A postal code. For example, 9404', jsonSchemaExamples: ['9409'] }),
  ),
  street_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'The street address. For example, 1600 Amphitheatre Pkwy.',
      jsonSchemaExamples: ['1600 Amphitheatre Pkwy.'],
    }),
  ),
}).annotate({ description: 'Facility' })

export type FacilityPartialSchema = Schema.Schema.Type<typeof FacilityPartialSchema>

export const FacilitySchema = (() => {
  const M0 = FacilityPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'name',
        'metro_area',
        'address_country',
        'address_locality',
        'address_region',
        'postal_code',
        'street_address',
        'organisation_name',
        'pops',
        'id',
      ].every((key) => key in input),
    ),
  )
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

export type FacilitySchema = Schema.Schema.Type<typeof FacilitySchema>

export const HealthResponsePartialSchema = Schema.Struct({
  checks: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'The "checks" object MAY have a number of unique keys,\none for each logical downstream dependency or sub-component.\n\nSince each sub-component may be backed by several nodes\nwith varying health statuses, these keys point to arrays\nof objects. In case of a single-node sub-component\n(or if presence of nodes is not relevant), a single-element\narray SHOULD be used as the value, for consistency.\n\nPlease see\nhttps://tools.ietf.org/id/draft-inadarei-api-health-check-04.html#the-checks-object\nfor details.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-friendly description of the service.' }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Is an object containing link relations and URIs [RFC3986]\nfor external links that MAY contain more information about\nthe health of the endpoint.',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of notes relevant to current state of health.',
    }),
  ),
  output: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Raw error output, in case of "fail" or "warn" states.',
    }),
  ),
  releaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Release version of the api implementation.\n',
      jsonSchemaExamples: ['1.23.0'],
    }),
  ),
  serviceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier of the service, in the application scope.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pass', 'fail', 'warn']).annotate({
      description: 'status indicates whether the service status is\nacceptable or not.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public version of the service.\n',
      jsonSchemaExamples: ['1'],
    }),
  ),
}).annotate({ description: 'Health Status Response' })

export type HealthResponsePartialSchema = Schema.Schema.Type<typeof HealthResponsePartialSchema>

export const HealthResponseSchema = (() => {
  const M0 = HealthResponsePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['status'].every((key) => key in input)))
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

export type HealthResponseSchema = Schema.Schema.Type<typeof HealthResponseSchema>

export const IXPSpecificFeatureFlagPartialSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'The description of the feature flag.\n',
      jsonSchemaExamples: ['RPKI reject invalid filtering is available'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'The name of the feature flag.\n', jsonSchemaExamples: ['RPKI'] }),
  ),
}).annotate({ description: 'IXP-Specific Feature Flag' })

export type IXPSpecificFeatureFlagPartialSchema = Schema.Schema.Type<
  typeof IXPSpecificFeatureFlagPartialSchema
>

export const IXPSpecificFeatureFlagSchema = (() => {
  const M0 = IXPSpecificFeatureFlagPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['name', 'description'].every((key) => key in input)))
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

export type IXPSpecificFeatureFlagSchema = Schema.Schema.Type<typeof IXPSpecificFeatureFlagSchema>

export const ImplementationResponsePartialSchema = Schema.Struct({
  schema_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version of the implemented IX-API schema.\n',
      jsonSchemaExamples: ['2.0.0'],
    }),
  ),
  service_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version of the API service.\n',
      jsonSchemaExamples: ['1.23.0'],
    }),
  ),
  supported_network_feature_config_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of supported network feature config types.\n',
      jsonSchemaExamples: [['route_server']],
    }),
  ),
  supported_network_feature_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of supported network feature types.\n',
      jsonSchemaExamples: [['route_server']],
    }),
  ),
  supported_network_service_config_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of supported network service config types.\n',
      jsonSchemaExamples: [['exchange_lan', 'p2p_vc', 'cloud_vc']],
    }),
  ),
  supported_network_service_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of network service types, supported by the IX.\n',
      jsonSchemaExamples: [['exchange_lan', 'p2p_vc', 'cloud_vc']],
    }),
  ),
  supported_operations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of implemented operations of the ix-api schema.\n',
      jsonSchemaExamples: [
        ['connections_list', 'connections_read', 'network_service_configs_create'],
      ],
    }),
  ),
}).annotate({ description: 'API Implementation' })

export type ImplementationResponsePartialSchema = Schema.Schema.Type<
  typeof ImplementationResponsePartialSchema
>

export const ImplementationResponseSchema = (() => {
  const M0 = ImplementationResponsePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'schema_version',
        'supported_network_service_types',
        'supported_network_service_config_types',
        'supported_network_feature_types',
        'supported_network_feature_config_types',
        'supported_operations',
      ].every((key) => key in input),
    ),
  )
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

export type ImplementationResponseSchema = Schema.Schema.Type<typeof ImplementationResponseSchema>

export const InvoiceablePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
}).annotate({ description: 'Invoiceable' })

export type InvoiceablePartialSchema = Schema.Schema.Type<typeof InvoiceablePartialSchema>

export const InvoiceableSchema = (() => {
  const M0 = InvoiceablePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['billing_account'].every((key) => key in input)))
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

export type InvoiceableSchema = Schema.Schema.Type<typeof InvoiceableSchema>

export const IpAddressPartialSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
      jsonSchemaExamples: ['23.142.52.0'],
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  fqdn: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  prefix_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(128),
    ).annotate({ description: 'The CIDR ip prefix length\n', jsonSchemaExamples: [23] }),
  ),
  valid_not_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  valid_not_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the internet protocol.\n',
      jsonSchemaExamples: [4],
    }),
  ),
}).annotate({ description: 'IP-Address' })

export type IpAddressPartialSchema = Schema.Schema.Type<typeof IpAddressPartialSchema>

export const IpAddressSchema = (() => {
  const M0 = IpAddressPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length', 'id'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type IpAddressSchema = Schema.Schema.Type<typeof IpAddressSchema>

export const IpAddressRequestPartialSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
      jsonSchemaExamples: ['23.142.52.0'],
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  fqdn: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  prefix_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(128),
    ).annotate({ description: 'The CIDR ip prefix length\n', jsonSchemaExamples: [23] }),
  ),
  valid_not_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  valid_not_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the internet protocol.\n',
      jsonSchemaExamples: [4],
    }),
  ),
}).annotate({ description: 'IP-Address / Prefix allocation Request' })

export type IpAddressRequestPartialSchema = Schema.Schema.Type<typeof IpAddressRequestPartialSchema>

export const IpAddressRequestSchema = (() => {
  const M0 = IpAddressRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type IpAddressRequestSchema = Schema.Schema.Type<typeof IpAddressRequestSchema>

export const IpAddressUpdatePartialSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
      jsonSchemaExamples: ['23.142.52.0'],
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  fqdn: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  prefix_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(128),
    ).annotate({ description: 'The CIDR ip prefix length\n', jsonSchemaExamples: [23] }),
  ),
  valid_not_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  valid_not_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the internet protocol.\n',
      jsonSchemaExamples: [4],
    }),
  ),
}).annotate({ description: 'IP-Address Update' })

export type IpAddressUpdatePartialSchema = Schema.Schema.Type<typeof IpAddressUpdatePartialSchema>

export const IpAddressUpdateSchema = (() => {
  const M0 = IpAddressUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type IpAddressUpdateSchema = Schema.Schema.Type<typeof IpAddressUpdateSchema>

export const MP2MPNetworkProductOfferingPartialSchema = Schema.Struct({
  bandwidth_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
    }),
  ),
  bandwidth_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When configuring access to the network service, at least\nthis `capacity` must be provided.',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  downgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na lower bandwidth.',
    }),
  ),
  handover_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      jsonSchemaExamples: ['met:29381993:NYC'],
    }),
  ),
  handover_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      jsonSchemaExamples: ['191239810'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 160, {
        expected: 'a string of at most 160 characters',
      }),
    ).annotate({ description: 'Name of the product' }),
  ),
  physical_port_speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
    }),
  ),
  provider_vlans: Schema.optionalKey(
    Schema.Literals(['single', 'multi']).annotate({
      description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.Literals(['connection', 'demarc', 'network_service', 'network_service_config']).annotate(
      {
        description: 'The resource type refers to an ix-api resource.\n',
        jsonSchemaExamples: ['network_service'],
      },
    ),
  ),
  service_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      jsonSchemaExamples: ['met:213913485:LON'],
    }),
  ),
  service_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      jsonSchemaExamples: ['9123843'],
    }),
  ),
  service_provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the provider providing the service.\n',
      jsonSchemaExamples: ['AWS'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['mp2mp_vc'] }),
  upgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na higher bandwidth.',
    }),
  ),
}).annotate({ description: 'MP2MP Network Product Offering' })

export type MP2MPNetworkProductOfferingPartialSchema = Schema.Schema.Type<
  typeof MP2MPNetworkProductOfferingPartialSchema
>

export const MP2MPNetworkProductOfferingSchema = (() => {
  const M0 = MP2MPNetworkProductOfferingPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type MP2MPNetworkProductOfferingSchema = Schema.Schema.Type<
  typeof MP2MPNetworkProductOfferingSchema
>

export const MP2MPNetworkServicePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  member_joining_rules: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'Name of the multi-point to multi-point\nvirtual circuit.' }),
  ),
  network_features: Schema.optionalKey(Schema.Array(Schema.String)),
  nsc_required_contact_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
      readOnly: true,
    }),
  ),
  product_offering: Schema.optionalKey(Schema.String),
  public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
  }),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['mp2mp_vc'] }),
}).annotate({ description: 'MP2MP Network Service' })

export type MP2MPNetworkServicePartialSchema = Schema.Schema.Type<
  typeof MP2MPNetworkServicePartialSchema
>

export const MP2MPNetworkServiceSchema = (() => {
  const M0 = MP2MPNetworkServicePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'name',
        'member_joining_rules',
        'network_features',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type MP2MPNetworkServiceSchema = Schema.Schema.Type<typeof MP2MPNetworkServiceSchema>

export const MP2MPNetworkServiceConfigPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  macs: Schema.optionalKey(Schema.Array(Schema.String)),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the configured network service.' }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['mp2mp_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'MP2MP Network Service Config' })

export type MP2MPNetworkServiceConfigPartialSchema = Schema.Schema.Type<
  typeof MP2MPNetworkServiceConfigPartialSchema
>

export const MP2MPNetworkServiceConfigSchema = (() => {
  const M0 = MP2MPNetworkServiceConfigPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type MP2MPNetworkServiceConfigSchema = Schema.Schema.Type<
  typeof MP2MPNetworkServiceConfigSchema
>

export const MP2MPNetworkServiceConfigRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  macs: Schema.optionalKey(Schema.Array(Schema.String)),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the `NetworkService` to configure.' }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['mp2mp_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'MP2MP Network Service Config Request' })

export type MP2MPNetworkServiceConfigRequestPartialSchema = Schema.Schema.Type<
  typeof MP2MPNetworkServiceConfigRequestPartialSchema
>

export const MP2MPNetworkServiceConfigRequestSchema = (() => {
  const M0 = MP2MPNetworkServiceConfigRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type MP2MPNetworkServiceConfigRequestSchema = Schema.Schema.Type<
  typeof MP2MPNetworkServiceConfigRequestSchema
>

export const MP2MPNetworkServiceConfigUpdatePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  macs: Schema.optionalKey(Schema.Array(Schema.String)),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['mp2mp_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'MP2MP Network Service Config Update' })

export type MP2MPNetworkServiceConfigUpdatePartialSchema = Schema.Schema.Type<
  typeof MP2MPNetworkServiceConfigUpdatePartialSchema
>

export const MP2MPNetworkServiceConfigUpdateSchema = (() => {
  const M0 = MP2MPNetworkServiceConfigUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type MP2MPNetworkServiceConfigUpdateSchema = Schema.Schema.Type<
  typeof MP2MPNetworkServiceConfigUpdateSchema
>

export const MP2MPNetworkServiceRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'Name of the multi-point to multi-point\nvirtual circuit.' }),
  ),
  product_offering: Schema.optionalKey(Schema.String),
  public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
  }),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['mp2mp_vc'] }),
}).annotate({ description: 'MP2MP Network Service Request' })

export type MP2MPNetworkServiceRequestPartialSchema = Schema.Schema.Type<
  typeof MP2MPNetworkServiceRequestPartialSchema
>

export const MP2MPNetworkServiceRequestSchema = (() => {
  const M0 = MP2MPNetworkServiceRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'name',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type MP2MPNetworkServiceRequestSchema = Schema.Schema.Type<
  typeof MP2MPNetworkServiceRequestSchema
>

export const MacAddressPartialSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unicast MAC address, formatted hexadecimal values with colons.\n',
      jsonSchemaExamples: ['42:23:bc:8e:b8:b0'],
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  valid_not_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  valid_not_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ description: 'MAC-Address' })

export type MacAddressPartialSchema = Schema.Schema.Type<typeof MacAddressPartialSchema>

export const MacAddressSchema = (() => {
  const M0 = MacAddressPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'address', 'id'].every((key) => key in input),
    ),
  )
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

export type MacAddressSchema = Schema.Schema.Type<typeof MacAddressSchema>

export const MacAddressRequestPartialSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unicast MAC address, formatted hexadecimal values with colons.\n',
      jsonSchemaExamples: ['42:23:bc:8e:b8:b0'],
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  valid_not_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  valid_not_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ description: 'MAC-Address Request' })

export type MacAddressRequestPartialSchema = Schema.Schema.Type<
  typeof MacAddressRequestPartialSchema
>

export const MacAddressRequestSchema = (() => {
  const M0 = MacAddressRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'address'].every((key) => key in input),
    ),
  )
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

export type MacAddressRequestSchema = Schema.Schema.Type<typeof MacAddressRequestSchema>

export const ManageablePartialSchema = Schema.Struct({
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
}).annotate({ description: 'Managed' })

export type ManageablePartialSchema = Schema.Schema.Type<typeof ManageablePartialSchema>

export const ManageableSchema = (() => {
  const M0 = ManageablePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['managing_account'].every((key) => key in input)))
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

export type ManageableSchema = Schema.Schema.Type<typeof ManageableSchema>

export const MemberJoiningRuleSchema = Schema.Union([
  (() => {
    const M0 = AllowMemberJoiningRuleSchema
    const M1 = Schema.Struct({ type: Schema.Literal('allow') })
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
  })(),
  (() => {
    const M0 = DenyMemberJoiningRuleSchema
    const M1 = Schema.Struct({ type: Schema.Literal('deny') })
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
  })(),
]).annotate({ description: 'Polymorphic Member Joining Rule' })

export type MemberJoiningRuleSchema = Schema.Schema.Type<typeof MemberJoiningRuleSchema>

export const MemberJoiningRulePartialSchema = Schema.Union([
  (() => {
    const M0 = AllowMemberJoiningRulePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('allow') })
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
  })(),
  (() => {
    const M0 = DenyMemberJoiningRulePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('deny') })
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
  })(),
]).annotate({ description: 'Polymorphic Member Joining Rule' })

export type MemberJoiningRulePartialSchema = Schema.Schema.Type<
  typeof MemberJoiningRulePartialSchema
>

export const MemberJoiningRuleRequestSchema = Schema.Union([
  (() => {
    const M0 = AllowMemberJoiningRuleRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('allow') })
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
  })(),
  (() => {
    const M0 = DenyMemberJoiningRuleRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('deny') })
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
  })(),
]).annotate({ description: 'Polymorphic Member Joining Rule Request' })

export type MemberJoiningRuleRequestSchema = Schema.Schema.Type<
  typeof MemberJoiningRuleRequestSchema
>

export const MemberJoiningRuleRequestPartialSchema = Schema.Union([
  (() => {
    const M0 = AllowMemberJoiningRuleRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('allow') })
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
  })(),
  (() => {
    const M0 = DenyMemberJoiningRuleRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('deny') })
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
  })(),
]).annotate({ description: 'Polymorphic Member Joining Rule Request' })

export type MemberJoiningRuleRequestPartialSchema = Schema.Schema.Type<
  typeof MemberJoiningRuleRequestPartialSchema
>

export const MemberJoiningRuleUpdateSchema = Schema.Union([
  (() => {
    const M0 = AllowMemberJoiningRuleUpdateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('allow') })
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
  })(),
  (() => {
    const M0 = DenyMemberJoiningRuleUpdateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('deny') })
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
  })(),
]).annotate({ description: 'Polymorphic Member Joining Rule Update' })

export type MemberJoiningRuleUpdateSchema = Schema.Schema.Type<typeof MemberJoiningRuleUpdateSchema>

export const MemberJoiningRuleUpdatePartialSchema = Schema.Union([
  (() => {
    const M0 = AllowMemberJoiningRuleUpdatePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('allow') })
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
  })(),
  (() => {
    const M0 = DenyMemberJoiningRuleUpdatePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('deny') })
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
  })(),
]).annotate({ description: 'Polymorphic Member Joining Rule Update' })

export type MemberJoiningRuleUpdatePartialSchema = Schema.Schema.Type<
  typeof MemberJoiningRuleUpdatePartialSchema
>

export const MetroAreaPartialSchema = Schema.Struct({
  display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'The name of the metro area. Likely the same as the IATA code.\n',
      jsonSchemaExamples: ['FRA'],
    }),
  ),
  facilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of facilities the metro area network.',
    }),
  ),
  iata_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'The three letter IATA airport code for identiying the\nmetro area.\n',
      jsonSchemaExamples: ['FRA'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  metro_area_networks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of networks in the metro area.' }),
  ),
  un_locode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ).annotate({
      description: 'The UN/LOCODE for identifying the metro area.\n',
      jsonSchemaExamples: ['DE FRA'],
    }),
  ),
}).annotate({ description: 'MetroArea' })

export type MetroAreaPartialSchema = Schema.Schema.Type<typeof MetroAreaPartialSchema>

export const MetroAreaSchema = (() => {
  const M0 = MetroAreaPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['id', 'un_locode', 'iata_code', 'display_name', 'facilities', 'metro_area_networks'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type MetroAreaSchema = Schema.Schema.Type<typeof MetroAreaSchema>

export const MetroAreaNetworkPartialSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the metro area.\n',
      jsonSchemaExamples: ['met:199399:FRA'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description: 'The name of the metro area network.\n',
      jsonSchemaExamples: ['MY-IX-FRA1'],
    }),
  ),
  pops: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of pops in the metro area network.',
    }),
  ),
  service_provider: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'The service provider is operating the network.\nUsually the exchange.\n',
      jsonSchemaExamples: ['MY-IX'],
    }),
  ),
}).annotate({ description: 'MetroAreaNetwork' })

export type MetroAreaNetworkPartialSchema = Schema.Schema.Type<typeof MetroAreaNetworkPartialSchema>

export const MetroAreaNetworkSchema = (() => {
  const M0 = MetroAreaNetworkPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['name', 'metro_area', 'service_provider', 'pops', 'id'].every((key) => key in input),
    ),
  )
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

export type MetroAreaNetworkSchema = Schema.Schema.Type<typeof MetroAreaNetworkSchema>

export const RouteServerNetworkFeaturePartialSchema = Schema.Struct({
  address_families: Schema.optionalKey(
    Schema.Array(Schema.Literals(['af_inet', 'af_inet6'])).annotate({
      description:
        'When creating a route server feature config, remember\nto specify which address family or families to use:\n\nIf the route server network feature only supports `af_inet`,\nthen the `as_set_v4` in the network feature config is required.\n\nIf only `af_inet6` is supported, then the `as_set_v6` is required.\n\nIf both `af_inet` and `af_inet6` are supported, either\n`as_set_v4` or `as_set_v6` is required, but both can be provided\nin the network service config.\n',
      jsonSchemaExamples: [['af_inet']],
    }),
  ),
  asn: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  available_bgp_session_types: Schema.optionalKey(
    Schema.Array(Schema.Literals(['active', 'passive'])).annotate({
      description: 'The route server provides the following session modes.\n',
      jsonSchemaExamples: [['passive']],
    }),
  ),
  flags: Schema.optionalKey(
    Schema.Array(IXPSpecificFeatureFlagSchema).annotate({
      description:
        'A list of IXP specific feature flags. This can be used\nto see if e.g. RPKI hard filtering is available.',
    }),
  ),
  fqdn: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'The FQDN of the route server.\n',
      jsonSchemaExamples: ['rs1.moon-ix.net'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  ip_v4: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IPv4 address in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nnotation.\n',
      jsonSchemaExamples: ['23.42.0.1'],
    }),
  ),
  ip_v6: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IPv6 address in hexadecimal colon separated notation.\n',
      jsonSchemaExamples: ['2001:23:42::1'],
    }),
  ),
  looking_glass_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url of the looking glass.\n',
      jsonSchemaExamples: ['https://lg.moon-ix.net/rs1'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  network_service: Schema.optionalKey(Schema.String),
  nfc_required_contact_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe role assignments is associated with the network feature\nconfig through the `role_assignments` list property.',
      readOnly: true,
    }),
  ),
  required: Schema.optionalKey(Schema.Boolean),
  session_mode: Schema.optionalKey(
    Schema.Literals(['public', 'collector']).annotate({
      description:
        'When creating a route server feature config, remember\nto specify the same session_mode as the route server.\n',
      jsonSchemaExamples: ['public'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['route_server'] }),
}).annotate({ description: 'Route Server Network Feature' })

export type RouteServerNetworkFeaturePartialSchema = Schema.Schema.Type<
  typeof RouteServerNetworkFeaturePartialSchema
>

export const RouteServerNetworkFeatureSchema = (() => {
  const M0 = RouteServerNetworkFeaturePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'id',
        'name',
        'required',
        'flags',
        'network_service',
        'asn',
        'fqdn',
        'address_families',
        'session_mode',
        'available_bgp_session_types',
        'ip_v4',
        'ip_v6',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type RouteServerNetworkFeatureSchema = Schema.Schema.Type<
  typeof RouteServerNetworkFeatureSchema
>

export const NetworkFeatureSchema = Schema.Union([
  (() => {
    const M0 = RouteServerNetworkFeatureSchema
    const M1 = Schema.Struct({ type: Schema.Literal('route_server') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Feature' })

export type NetworkFeatureSchema = Schema.Schema.Type<typeof NetworkFeatureSchema>

export const RouteServerNetworkFeatureConfigPartialSchema = Schema.Struct({
  as_set_v4: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
      jsonSchemaExamples: ['MOON-AS@RIPE'],
    }),
  ),
  as_set_v6: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
      jsonSchemaExamples: ['MOON-AS@RIPE'],
    }),
  ),
  asn: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(4294967295n),
      )
      .annotate({ description: 'The ASN of the peer.\n', jsonSchemaExamples: [4200000023] }),
  ),
  bgp_session_type: Schema.optionalKey(
    Schema.Literals(['active', 'passive']).annotate({
      description:
        'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
      jsonSchemaExamples: ['passive'],
    }),
  ),
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  insert_ixp_asn: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
  }),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  max_prefix_v4: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
      jsonSchemaExamples: [5000],
    }),
  ),
  max_prefix_v6: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
      jsonSchemaExamples: [5000],
    }),
  ),
  network_feature: Schema.optionalKey(Schema.String),
  network_service_config: Schema.optionalKey(Schema.String),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'The cleartext BGP session password',
      jsonSchemaExamples: ['bgp-session-test-23'],
    }),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  session_mode: Schema.optionalKey(
    Schema.Literals(['public', 'collector']).annotate({
      description: 'Set the session mode with the routeserver.\n',
      jsonSchemaExamples: ['public'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['route_server'] }),
}).annotate({ description: 'Route Server Network Feature Config' })

export type RouteServerNetworkFeatureConfigPartialSchema = Schema.Schema.Type<
  typeof RouteServerNetworkFeatureConfigPartialSchema
>

export const RouteServerNetworkFeatureConfigSchema = (() => {
  const M0 = RouteServerNetworkFeatureConfigPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'network_feature',
        'network_service_config',
        'asn',
        'session_mode',
        'bgp_session_type',
        'ip',
        'id',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type RouteServerNetworkFeatureConfigSchema = Schema.Schema.Type<
  typeof RouteServerNetworkFeatureConfigSchema
>

export const NetworkFeatureConfigSchema = Schema.Union([
  (() => {
    const M0 = RouteServerNetworkFeatureConfigSchema
    const M1 = Schema.Struct({ type: Schema.Literal('route_server') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Feature Config' })

export type NetworkFeatureConfigSchema = Schema.Schema.Type<typeof NetworkFeatureConfigSchema>

export const NetworkFeatureConfigPartialSchema = Schema.Union([
  (() => {
    const M0 = RouteServerNetworkFeatureConfigPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('route_server') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Feature Config' })

export type NetworkFeatureConfigPartialSchema = Schema.Schema.Type<
  typeof NetworkFeatureConfigPartialSchema
>

export const RouteServerNetworkFeatureConfigRequestPartialSchema = Schema.Struct({
  as_set_v4: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
      jsonSchemaExamples: ['MOON-AS@RIPE'],
    }),
  ),
  as_set_v6: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
      jsonSchemaExamples: ['MOON-AS@RIPE'],
    }),
  ),
  asn: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(4294967295n),
      )
      .annotate({ description: 'The ASN of the peer.\n', jsonSchemaExamples: [4200000023] }),
  ),
  bgp_session_type: Schema.optionalKey(
    Schema.Literals(['active', 'passive']).annotate({
      description:
        'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
      jsonSchemaExamples: ['passive'],
    }),
  ),
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  insert_ixp_asn: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
  }),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  max_prefix_v4: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
      jsonSchemaExamples: [5000],
    }),
  ),
  max_prefix_v6: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
      jsonSchemaExamples: [5000],
    }),
  ),
  network_feature: Schema.optionalKey(Schema.String),
  network_service_config: Schema.optionalKey(Schema.String),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'The cleartext BGP session password',
      jsonSchemaExamples: ['bgp-session-test-23'],
    }),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  session_mode: Schema.optionalKey(
    Schema.Literals(['public', 'collector']).annotate({
      description: 'Set the session mode with the routeserver.\n',
      jsonSchemaExamples: ['public'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['route_server'] }),
}).annotate({ description: 'Route Server Network Feature Config Request' })

export type RouteServerNetworkFeatureConfigRequestPartialSchema = Schema.Schema.Type<
  typeof RouteServerNetworkFeatureConfigRequestPartialSchema
>

export const RouteServerNetworkFeatureConfigRequestSchema = (() => {
  const M0 = RouteServerNetworkFeatureConfigRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'network_feature',
        'network_service_config',
        'asn',
        'session_mode',
        'bgp_session_type',
        'ip',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type RouteServerNetworkFeatureConfigRequestSchema = Schema.Schema.Type<
  typeof RouteServerNetworkFeatureConfigRequestSchema
>

export const NetworkFeatureConfigRequestSchema = Schema.Union([
  (() => {
    const M0 = RouteServerNetworkFeatureConfigRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('route_server') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Feature Config Request' })

export type NetworkFeatureConfigRequestSchema = Schema.Schema.Type<
  typeof NetworkFeatureConfigRequestSchema
>

export const NetworkFeatureConfigRequestPartialSchema = Schema.Union([
  (() => {
    const M0 = RouteServerNetworkFeatureConfigRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('route_server') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Feature Config Request' })

export type NetworkFeatureConfigRequestPartialSchema = Schema.Schema.Type<
  typeof NetworkFeatureConfigRequestPartialSchema
>

export const RouteServerNetworkFeatureConfigUpdatePartialSchema = Schema.Struct({
  as_set_v4: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
      jsonSchemaExamples: ['MOON-AS@RIPE'],
    }),
  ),
  as_set_v6: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
      jsonSchemaExamples: ['MOON-AS@RIPE'],
    }),
  ),
  asn: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(4294967295n),
      )
      .annotate({ description: 'The ASN of the peer.\n', jsonSchemaExamples: [4200000023] }),
  ),
  bgp_session_type: Schema.optionalKey(
    Schema.Literals(['active', 'passive']).annotate({
      description:
        'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
      jsonSchemaExamples: ['passive'],
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  insert_ixp_asn: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
  }),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  max_prefix_v4: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
      jsonSchemaExamples: [5000],
    }),
  ),
  max_prefix_v6: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
      jsonSchemaExamples: [5000],
    }),
  ),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'The cleartext BGP session password',
      jsonSchemaExamples: ['bgp-session-test-23'],
    }),
  session_mode: Schema.optionalKey(
    Schema.Literals(['public', 'collector']).annotate({
      description: 'Set the session mode with the routeserver.\n',
      jsonSchemaExamples: ['public'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['route_server'] }),
}).annotate({ description: 'Route Server Network Feature Config Update' })

export type RouteServerNetworkFeatureConfigUpdatePartialSchema = Schema.Schema.Type<
  typeof RouteServerNetworkFeatureConfigUpdatePartialSchema
>

export const RouteServerNetworkFeatureConfigUpdateSchema = (() => {
  const M0 = RouteServerNetworkFeatureConfigUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'asn',
        'session_mode',
        'bgp_session_type',
        'ip',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type RouteServerNetworkFeatureConfigUpdateSchema = Schema.Schema.Type<
  typeof RouteServerNetworkFeatureConfigUpdateSchema
>

export const NetworkFeatureConfigUpdateSchema = Schema.Union([
  (() => {
    const M0 = RouteServerNetworkFeatureConfigUpdateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('route_server') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Feauture Config Update' })

export type NetworkFeatureConfigUpdateSchema = Schema.Schema.Type<
  typeof NetworkFeatureConfigUpdateSchema
>

export const NetworkFeatureConfigUpdatePartialSchema = Schema.Union([
  (() => {
    const M0 = RouteServerNetworkFeatureConfigUpdatePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('route_server') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Feauture Config Update' })

export type NetworkFeatureConfigUpdatePartialSchema = Schema.Schema.Type<
  typeof NetworkFeatureConfigUpdatePartialSchema
>

export const NetworkFeaturePartialSchema = Schema.Union([
  (() => {
    const M0 = RouteServerNetworkFeaturePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('route_server') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Feature' })

export type NetworkFeaturePartialSchema = Schema.Schema.Type<typeof NetworkFeaturePartialSchema>

export const P2PNetworkServicePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
    }),
  ),
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  joining_member_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account of the B-side member joining the virtual circuit.\n',
      jsonSchemaExamples: ['231829'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  nsc_required_contact_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
      readOnly: true,
    }),
  ),
  product_offering: Schema.optionalKey(Schema.String),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2p_vc'] }),
}).annotate({ description: 'P2P Network Service' })

export type P2PNetworkServicePartialSchema = Schema.Schema.Type<
  typeof P2PNetworkServicePartialSchema
>

export const P2PNetworkServiceSchema = (() => {
  const M0 = P2PNetworkServicePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'joining_member_account',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2PNetworkServiceSchema = Schema.Schema.Type<typeof P2PNetworkServiceSchema>

export const P2MPNetworkServicePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  member_joining_rules: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'Name of the point to multi-point virtual circuit.' }),
  ),
  network_features: Schema.optionalKey(Schema.Array(Schema.String)),
  nsc_required_contact_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
      readOnly: true,
    }),
  ),
  product_offering: Schema.optionalKey(Schema.String),
  public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
  }),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2mp_vc'] }),
}).annotate({ description: 'P2MP Network Service' })

export type P2MPNetworkServicePartialSchema = Schema.Schema.Type<
  typeof P2MPNetworkServicePartialSchema
>

export const P2MPNetworkServiceSchema = (() => {
  const M0 = P2MPNetworkServicePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'name',
        'network_features',
        'member_joining_rules',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2MPNetworkServiceSchema = Schema.Schema.Type<typeof P2MPNetworkServiceSchema>

export const NetworkServiceSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkServiceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkServiceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Services' })

export type NetworkServiceSchema = Schema.Schema.Type<typeof NetworkServiceSchema>

export const NetworkServiceChangeRequestPartialSchema = Schema.Struct({
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The desired capacity of the service in Mbps.\n\nMust be within the range of `bandwidth_min` and\n`bandwidth_max` of the `ProductOffering`.\n\nWhen `null` the maximum capacity wil be used.',
    }),
  ),
  product_offering: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Migrate to a diffrent product offering. Please note, that\nthe offering only may differ in bandwidth.',
    }),
  ),
}).annotate({ description: 'NetworkServiceChangeRequest' })

export type NetworkServiceChangeRequestPartialSchema = Schema.Schema.Type<
  typeof NetworkServiceChangeRequestPartialSchema
>

export const NetworkServiceChangeRequestSchema = (() => {
  const M0 = NetworkServiceChangeRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['product_offering'].every((key) => key in input)))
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

export type NetworkServiceChangeRequestSchema = Schema.Schema.Type<
  typeof NetworkServiceChangeRequestSchema
>

export const P2PNetworkServiceConfigPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the configured network service.' }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2p_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'P2P Network Service Config' })

export type P2PNetworkServiceConfigPartialSchema = Schema.Schema.Type<
  typeof P2PNetworkServiceConfigPartialSchema
>

export const P2PNetworkServiceConfigSchema = (() => {
  const M0 = P2PNetworkServiceConfigPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2PNetworkServiceConfigSchema = Schema.Schema.Type<typeof P2PNetworkServiceConfigSchema>

export const P2MPNetworkServiceConfigPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  charged_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  decommission_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the configured network service.' }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role: Schema.Literals(['root', 'leaf'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('leaf')))
    .annotate({
      description:
        'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2mp_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'P2MP Network Service Config' })

export type P2MPNetworkServiceConfigPartialSchema = Schema.Schema.Type<
  typeof P2MPNetworkServiceConfigPartialSchema
>

export const P2MPNetworkServiceConfigSchema = (() => {
  const M0 = P2MPNetworkServiceConfigPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2MPNetworkServiceConfigSchema = Schema.Schema.Type<
  typeof P2MPNetworkServiceConfigSchema
>

export const NetworkServiceConfigSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkServiceConfigSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkServiceConfigSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceConfigSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceConfigSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceConfigSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Service Config' })

export type NetworkServiceConfigSchema = Schema.Schema.Type<typeof NetworkServiceConfigSchema>

export const NetworkServiceConfigPartialSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkServiceConfigPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkServiceConfigPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceConfigPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceConfigPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceConfigPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Service Config' })

export type NetworkServiceConfigPartialSchema = Schema.Schema.Type<
  typeof NetworkServiceConfigPartialSchema
>

export const P2PNetworkServiceConfigRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the `NetworkService` to configure.' }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2p_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'P2P Network Service Config Request' })

export type P2PNetworkServiceConfigRequestPartialSchema = Schema.Schema.Type<
  typeof P2PNetworkServiceConfigRequestPartialSchema
>

export const P2PNetworkServiceConfigRequestSchema = (() => {
  const M0 = P2PNetworkServiceConfigRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2PNetworkServiceConfigRequestSchema = Schema.Schema.Type<
  typeof P2PNetworkServiceConfigRequestSchema
>

export const P2MPNetworkServiceConfigRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  network_service: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the `NetworkService` to configure.' }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role: Schema.Literals(['root', 'leaf'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('leaf')))
    .annotate({
      description:
        'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2mp_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'P2MP Network Service Config Request' })

export type P2MPNetworkServiceConfigRequestPartialSchema = Schema.Schema.Type<
  typeof P2MPNetworkServiceConfigRequestPartialSchema
>

export const P2MPNetworkServiceConfigRequestSchema = (() => {
  const M0 = P2MPNetworkServiceConfigRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2MPNetworkServiceConfigRequestSchema = Schema.Schema.Type<
  typeof P2MPNetworkServiceConfigRequestSchema
>

export const NetworkServiceConfigRequestSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkServiceConfigRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkServiceConfigRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceConfigRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceConfigRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceConfigRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorhic Network Service Config Request' })

export type NetworkServiceConfigRequestSchema = Schema.Schema.Type<
  typeof NetworkServiceConfigRequestSchema
>

export const NetworkServiceConfigRequestPartialSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkServiceConfigRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkServiceConfigRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceConfigRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceConfigRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceConfigRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorhic Network Service Config Request' })

export type NetworkServiceConfigRequestPartialSchema = Schema.Schema.Type<
  typeof NetworkServiceConfigRequestPartialSchema
>

export const P2PNetworkServiceConfigUpdatePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2p_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'P2P Network Service Config Update' })

export type P2PNetworkServiceConfigUpdatePartialSchema = Schema.Schema.Type<
  typeof P2PNetworkServiceConfigUpdatePartialSchema
>

export const P2PNetworkServiceConfigUpdateSchema = (() => {
  const M0 = P2PNetworkServiceConfigUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2PNetworkServiceConfigUpdateSchema = Schema.Schema.Type<
  typeof P2PNetworkServiceConfigUpdateSchema
>

export const NetworkServiceConfigUpdateSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkServiceConfigUpdateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkServiceConfigUpdateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceConfigRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceConfigRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceConfigUpdateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Service Config' })

export type NetworkServiceConfigUpdateSchema = Schema.Schema.Type<
  typeof NetworkServiceConfigUpdateSchema
>

export const NetworkServiceConfigUpdatePartialSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkServiceConfigUpdatePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkServiceConfigUpdatePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceConfigRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceConfigRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceConfigUpdatePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Service Config' })

export type NetworkServiceConfigUpdatePartialSchema = Schema.Schema.Type<
  typeof NetworkServiceConfigUpdatePartialSchema
>

export const NetworkServiceDeleteResponseSchema = Schema.Union([
  (() => {
    const M0 = P2PNetworkServiceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Service Request' })

export type NetworkServiceDeleteResponseSchema = Schema.Schema.Type<
  typeof NetworkServiceDeleteResponseSchema
>

export const NetworkServiceDeleteResponsePartialSchema = Schema.Union([
  (() => {
    const M0 = P2PNetworkServicePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServicePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServicePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServicePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Service Request' })

export type NetworkServiceDeleteResponsePartialSchema = Schema.Schema.Type<
  typeof NetworkServiceDeleteResponsePartialSchema
>

export const NetworkServicePartialSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkServicePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkServicePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServicePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServicePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServicePartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Services' })

export type NetworkServicePartialSchema = Schema.Schema.Type<typeof NetworkServicePartialSchema>

export const P2PNetworkServiceRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  joining_member_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account of the B-side member joining the virtual circuit.\n',
      jsonSchemaExamples: ['231829'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  product_offering: Schema.optionalKey(Schema.String),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2p_vc'] }),
}).annotate({ description: 'P2P Network Service Request' })

export type P2PNetworkServiceRequestPartialSchema = Schema.Schema.Type<
  typeof P2PNetworkServiceRequestPartialSchema
>

export const P2PNetworkServiceRequestSchema = (() => {
  const M0 = P2PNetworkServiceRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'joining_member_account',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2PNetworkServiceRequestSchema = Schema.Schema.Type<
  typeof P2PNetworkServiceRequestSchema
>

export const P2MPNetworkServiceRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'Name of the point to multi-point virtual circuit.' }),
  ),
  product_offering: Schema.optionalKey(Schema.String),
  public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
  }),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2mp_vc'] }),
}).annotate({ description: 'P2MP Network Service Request' })

export type P2MPNetworkServiceRequestPartialSchema = Schema.Schema.Type<
  typeof P2MPNetworkServiceRequestPartialSchema
>

export const P2MPNetworkServiceRequestSchema = (() => {
  const M0 = P2MPNetworkServiceRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'name',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2MPNetworkServiceRequestSchema = Schema.Schema.Type<
  typeof P2MPNetworkServiceRequestSchema
>

export const NetworkServiceRequestSchema = Schema.Union([
  (() => {
    const M0 = P2PNetworkServiceRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Service Request' })

export type NetworkServiceRequestSchema = Schema.Schema.Type<typeof NetworkServiceRequestSchema>

export const NetworkServiceRequestPartialSchema = Schema.Union([
  (() => {
    const M0 = P2PNetworkServiceRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkServiceRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkServiceRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkServiceRequestPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Network Service Request' })

export type NetworkServiceRequestPartialSchema = Schema.Schema.Type<
  typeof NetworkServiceRequestPartialSchema
>

export const OwnablePartialSchema = Schema.Struct({
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
}).annotate({ description: 'Ownable' })

export type OwnablePartialSchema = Schema.Schema.Type<typeof OwnablePartialSchema>

export const OwnableSchema = (() => {
  const M0 = OwnablePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account'].every((key) => key in input),
    ),
  )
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

export type OwnableSchema = Schema.Schema.Type<typeof OwnableSchema>

export const P2MPNetworkProductOfferingPartialSchema = Schema.Struct({
  bandwidth_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
    }),
  ),
  bandwidth_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When configuring access to the network service, at least\nthis `capacity` must be provided.',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  downgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na lower bandwidth.',
    }),
  ),
  handover_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      jsonSchemaExamples: ['met:29381993:NYC'],
    }),
  ),
  handover_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      jsonSchemaExamples: ['191239810'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 160, {
        expected: 'a string of at most 160 characters',
      }),
    ).annotate({ description: 'Name of the product' }),
  ),
  physical_port_speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
    }),
  ),
  provider_vlans: Schema.optionalKey(
    Schema.Literals(['single', 'multi']).annotate({
      description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.Literals(['connection', 'demarc', 'network_service', 'network_service_config']).annotate(
      {
        description: 'The resource type refers to an ix-api resource.\n',
        jsonSchemaExamples: ['network_service'],
      },
    ),
  ),
  service_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      jsonSchemaExamples: ['met:213913485:LON'],
    }),
  ),
  service_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      jsonSchemaExamples: ['9123843'],
    }),
  ),
  service_provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the provider providing the service.\n',
      jsonSchemaExamples: ['AWS'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2mp_vc'] }),
  upgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na higher bandwidth.',
    }),
  ),
}).annotate({ description: 'P2MP Network Product Offering' })

export type P2MPNetworkProductOfferingPartialSchema = Schema.Schema.Type<
  typeof P2MPNetworkProductOfferingPartialSchema
>

export const P2MPNetworkProductOfferingSchema = (() => {
  const M0 = P2MPNetworkProductOfferingPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2MPNetworkProductOfferingSchema = Schema.Schema.Type<
  typeof P2MPNetworkProductOfferingSchema
>

export const P2MPNetworkServiceConfigUpdatePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the connection to use for this `NetworkServiceConfig`.',
    }),
  ),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  network_feature_configs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ids of `NetworkFeatureConfig`s.\n',
      jsonSchemaExamples: [['12356', '43829']],
      readOnly: true,
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role: Schema.Literals(['root', 'leaf'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('leaf')))
    .annotate({
      description:
        'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2mp_vc'] }),
  vlan_config: Schema.optionalKey(VlanConfigSchema),
}).annotate({ description: 'P2MP Network Service Config Update' })

export type P2MPNetworkServiceConfigUpdatePartialSchema = Schema.Schema.Type<
  typeof P2MPNetworkServiceConfigUpdatePartialSchema
>

export const P2MPNetworkServiceConfigUpdateSchema = (() => {
  const M0 = P2MPNetworkServiceConfigUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2MPNetworkServiceConfigUpdateSchema = Schema.Schema.Type<
  typeof P2MPNetworkServiceConfigUpdateSchema
>

export const P2PNetworkProductOfferingPartialSchema = Schema.Struct({
  bandwidth_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
    }),
  ),
  bandwidth_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'When configuring access to the network service, at least\nthis `capacity` must be provided.',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  downgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na lower bandwidth.',
    }),
  ),
  handover_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      jsonSchemaExamples: ['met:29381993:NYC'],
    }),
  ),
  handover_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      jsonSchemaExamples: ['191239810'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 160, {
        expected: 'a string of at most 160 characters',
      }),
    ).annotate({ description: 'Name of the product' }),
  ),
  physical_port_speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
    }),
  ),
  provider_vlans: Schema.optionalKey(
    Schema.Literals(['single', 'multi']).annotate({
      description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.Literals(['connection', 'demarc', 'network_service', 'network_service_config']).annotate(
      {
        description: 'The resource type refers to an ix-api resource.\n',
        jsonSchemaExamples: ['network_service'],
      },
    ),
  ),
  service_metro_area: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      jsonSchemaExamples: ['met:213913485:LON'],
    }),
  ),
  service_metro_area_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      jsonSchemaExamples: ['9123843'],
    }),
  ),
  service_provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the provider providing the service.\n',
      jsonSchemaExamples: ['AWS'],
    }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['p2p_vc'] }),
  upgrade_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the service can be migrated to\na higher bandwidth.',
    }),
  ),
}).annotate({ description: 'P2P Network Product Offering' })

export type P2PNetworkProductOfferingPartialSchema = Schema.Schema.Type<
  typeof P2PNetworkProductOfferingPartialSchema
>

export const P2PNetworkProductOfferingSchema = (() => {
  const M0 = P2PNetworkProductOfferingPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'type',
      ].every((key) => key in input),
    ),
  )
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

export type P2PNetworkProductOfferingSchema = Schema.Schema.Type<
  typeof P2PNetworkProductOfferingSchema
>

export const PointOfPresencePartialSchema = Schema.Struct({
  devices: Schema.optionalKey(Schema.Array(Schema.String)),
  facility: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  metro_area_network: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
}).annotate({ description: 'Point Of Presence' })

export type PointOfPresencePartialSchema = Schema.Schema.Type<typeof PointOfPresencePartialSchema>

export const PointOfPresenceSchema = (() => {
  const M0 = PointOfPresencePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['name', 'facility', 'metro_area_network', 'devices', 'id'].every((key) => key in input),
    ),
  )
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

export type PointOfPresenceSchema = Schema.Schema.Type<typeof PointOfPresenceSchema>

export const PortPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  connection: Schema.optionalKey(Schema.NullOr(Schema.String)),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  device: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The device the port.\n',
      jsonSchemaExamples: ['device:29139871'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  media_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        "The media type of the port.\nQuery the device's capabilities for available types.\n",
      jsonSchemaExamples: ['10GBASE-LR'],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Name of the port (set by the exchange)', readOnly: true }),
  pop: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Same as the `pop` of the `device`.\n',
      jsonSchemaExamples: ['pop:2913'],
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
}).annotate({ description: 'Port' })

export type PortPartialSchema = Schema.Schema.Type<typeof PortPartialSchema>

export const PortSchema = (() => {
  const M0 = PortPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'state',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'id',
        'media_type',
        'device',
        'pop',
      ].every((key) => key in input),
    ),
  )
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

export type PortSchema = Schema.Schema.Type<typeof PortSchema>

export const PortRequestPartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  connection: Schema.optionalKey(Schema.NullOr(Schema.String)),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  media_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        "The media type of the interface.\nSee the device's capabilities to see what types\nare available.\n",
      jsonSchemaExamples: ['10GBASE-LR'],
    }),
  ),
  pop: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Same as the `pop` of the `device`.\n',
      jsonSchemaExamples: ['pop:2913'],
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Port Request' })

export type PortRequestPartialSchema = Schema.Schema.Type<typeof PortRequestPartialSchema>

export const PortRequestSchema = (() => {
  const M0 = PortRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'pop',
        'media_type',
      ].every((key) => key in input),
    ),
  )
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

export type PortRequestSchema = Schema.Schema.Type<typeof PortRequestSchema>

export const PortUpdatePartialSchema = Schema.Struct({
  billing_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An account requires billing_information to be used as a `billing_account`.',
    }),
  ),
  connection: Schema.optionalKey(Schema.NullOr(Schema.String)),
  consuming_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      jsonSchemaExamples: ['2381982'],
    }),
  ),
  contract_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
      jsonSchemaExamples: ['contract:31824'],
    }),
  ),
  external_ref: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description: 'Reference field, free to use for the API user.',
      jsonSchemaExamples: ['IX:Service:23042'],
    }),
  ),
  managing_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      jsonSchemaExamples: ['238189294'],
    }),
  ),
  purchase_order: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Purchase Order ID which will be displayed on the invoice.\n',
      jsonSchemaExamples: ['Project: DC Moon'],
    }),
  role_assignments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      jsonSchemaExamples: [['c-impl:123', 'c-noc:331']],
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Port Update' })

export type PortUpdatePartialSchema = Schema.Schema.Type<typeof PortUpdatePartialSchema>

export const PortUpdateSchema = (() => {
  const M0 = PortUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['managing_account', 'consuming_account', 'billing_account', 'role_assignments'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type PortUpdateSchema = Schema.Schema.Type<typeof PortUpdateSchema>

export const ProblemResponsePartialSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this\noccurrence of the problem.',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI reference that identifies the specific\noccurrence of the problem.  It may or may not yield\nfurther information if dereferenced.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100)).annotate({
      description:
        'The HTTP status code ([RFC7231], Section 6)\ngenerated by the origin server for this occurrence\nof the problem.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short, human-readable summary of the problem type.\n\nIt SHOULD NOT change from occurrence to\noccurrence of the problem, except for purposes\nof localization (e.g., using proactive content\nnegotiation; see [RFC7231], Section 3.4).\n',
      jsonSchemaExamples: ['Some fields have validation errors.'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI reference (see RFC3986) that identifies the\nproblem type.\n\nThis specification encourages that, when\ndereferenced, it provide human-readable documentation\nfor the problem type (e.g., using HTML\n[W3C.REC-html5-20141028]).\n\nWhen this member is not present, its value is assumed\nto be "about:blank".\n',
      jsonSchemaExamples: ['about:blank'],
    }),
  ),
}).annotate({ description: 'Encodes a problem into an appropriate response body.' })

export type ProblemResponsePartialSchema = Schema.Schema.Type<typeof ProblemResponsePartialSchema>

export const ProblemResponseSchema = (() => {
  const M0 = ProblemResponsePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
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

export type ProblemResponseSchema = Schema.Schema.Type<typeof ProblemResponseSchema>

export const ProductOfferingSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkProductOfferingSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkProductOfferingSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkProductOfferingSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkProductOfferingSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkProductOfferingSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Product Offering' })

export type ProductOfferingSchema = Schema.Schema.Type<typeof ProductOfferingSchema>

export const ProductOfferingPartialSchema = Schema.Union([
  (() => {
    const M0 = ExchangeLanNetworkProductOfferingPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('exchange_lan') })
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
  })(),
  (() => {
    const M0 = P2PNetworkProductOfferingPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2p_vc') })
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
  })(),
  (() => {
    const M0 = MP2MPNetworkProductOfferingPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp2mp_vc') })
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
  })(),
  (() => {
    const M0 = P2MPNetworkProductOfferingPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('p2mp_vc') })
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
  })(),
  (() => {
    const M0 = CloudNetworkProductOfferingPartialSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cloud_vc') })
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
  })(),
]).annotate({ description: 'Polymorphic Product Offering' })

export type ProductOfferingPartialSchema = Schema.Schema.Type<typeof ProductOfferingPartialSchema>

export const RateLimitedNetworkServiceConfigPartialSchema = Schema.Struct({
  capacity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
    }),
  ),
}).annotate({ description: 'Rate limited network services include a capacity\nproperty.' })

export type RateLimitedNetworkServiceConfigPartialSchema = Schema.Schema.Type<
  typeof RateLimitedNetworkServiceConfigPartialSchema
>

export const RateLimitedNetworkServiceConfigSchema = (() => {
  const M0 = RateLimitedNetworkServiceConfigPartialSchema
  const M1 = Schema.Struct({})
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

export type RateLimitedNetworkServiceConfigSchema = Schema.Schema.Type<
  typeof RateLimitedNetworkServiceConfigSchema
>

export const RefreshTokenRequestPartialSchema = Schema.Struct({
  refresh_token: Schema.optionalKey(Schema.String),
}).annotate({ description: 'RefreshTokenRequest' })

export type RefreshTokenRequestPartialSchema = Schema.Schema.Type<
  typeof RefreshTokenRequestPartialSchema
>

export const RefreshTokenRequestSchema = (() => {
  const M0 = RefreshTokenRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['refresh_token'].every((key) => key in input)))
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

export type RefreshTokenRequestSchema = Schema.Schema.Type<typeof RefreshTokenRequestSchema>

export const RolePartialSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The name of the role.\n', jsonSchemaExamples: ['noc'] }),
  ),
  required_fields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'A list of required field names.\n',
      jsonSchemaExamples: [['name', 'email']],
    }),
  ),
}).annotate({ description: 'A role for a contact' })

export type RolePartialSchema = Schema.Schema.Type<typeof RolePartialSchema>

export const RoleSchema = (() => {
  const M0 = RolePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => ['name', 'required_fields', 'id'].every((key) => key in input)),
  )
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

export type RoleSchema = Schema.Schema.Type<typeof RoleSchema>

export const RoleAssignmentPartialSchema = Schema.Struct({
  contact: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `id` of a contact the role is assigned to.\n',
      jsonSchemaExamples: ['contact:42b'],
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `id` of a role the contact is assigned to.\n',
      jsonSchemaExamples: ['role:23'],
    }),
  ),
}).annotate({ description: 'A role assignment for a contact' })

export type RoleAssignmentPartialSchema = Schema.Schema.Type<typeof RoleAssignmentPartialSchema>

export const RoleAssignmentSchema = (() => {
  const M0 = RoleAssignmentPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['role', 'contact', 'id'].every((key) => key in input)))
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

export type RoleAssignmentSchema = Schema.Schema.Type<typeof RoleAssignmentSchema>

export const RoleAssignmentRequestPartialSchema = Schema.Struct({
  contact: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `id` of a contact the role is assigned to.\n',
      jsonSchemaExamples: ['contact:42b'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `id` of a role the contact is assigned to.\n',
      jsonSchemaExamples: ['role:23'],
    }),
  ),
}).annotate({ description: 'A role assignment request' })

export type RoleAssignmentRequestPartialSchema = Schema.Schema.Type<
  typeof RoleAssignmentRequestPartialSchema
>

export const RoleAssignmentRequestSchema = (() => {
  const M0 = RoleAssignmentRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['role', 'contact'].every((key) => key in input)))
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

export type RoleAssignmentRequestSchema = Schema.Schema.Type<typeof RoleAssignmentRequestSchema>

export const RoleAssignmentUpdatePartialSchema = Schema.Struct({
  contact: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `id` of a contact the role is assigned to.\n',
      jsonSchemaExamples: ['contact:42b'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `id` of a role the contact is assigned to.\n',
      jsonSchemaExamples: ['role:23'],
    }),
  ),
}).annotate({ description: 'A role assignemnt update' })

export type RoleAssignmentUpdatePartialSchema = Schema.Schema.Type<
  typeof RoleAssignmentUpdatePartialSchema
>

export const RoleAssignmentUpdateSchema = (() => {
  const M0 = RoleAssignmentUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['role', 'contact'].every((key) => key in input)))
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

export type RoleAssignmentUpdateSchema = Schema.Schema.Type<typeof RoleAssignmentUpdateSchema>

export const RoleRequestPartialSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The name of the role.\n', jsonSchemaExamples: ['noc'] }),
  ),
  required_fields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'A list of required field names.\n',
      jsonSchemaExamples: [['name', 'email']],
    }),
  ),
}).annotate({ description: 'A new role' })

export type RoleRequestPartialSchema = Schema.Schema.Type<typeof RoleRequestPartialSchema>

export const RoleRequestSchema = (() => {
  const M0 = RoleRequestPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['name', 'required_fields'].every((key) => key in input)))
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

export type RoleRequestSchema = Schema.Schema.Type<typeof RoleRequestSchema>

export const RoleUpdatePartialSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The name of the role.\n', jsonSchemaExamples: ['noc'] }),
  ),
  required_fields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description: 'A list of required field names.\n',
      jsonSchemaExamples: [['name', 'email']],
    }),
  ),
}).annotate({ description: 'A role update' })

export type RoleUpdatePartialSchema = Schema.Schema.Type<typeof RoleUpdatePartialSchema>

export const RoleUpdateSchema = (() => {
  const M0 = RoleUpdatePartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['name', 'required_fields'].every((key) => key in input)))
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

export type RoleUpdateSchema = Schema.Schema.Type<typeof RoleUpdateSchema>

export const StatefulPartialSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals([
      'requested',
      'allocated',
      'testing',
      'production',
      'production_change_pending',
      'decommission_requested',
      'decommissioned',
      'archived',
      'error',
      'operator',
      'scheduled',
    ]),
  ),
  status: Schema.optionalKey(Schema.Array(StatusSchema)),
}).annotate({ description: 'A stateful object' })

export type StatefulPartialSchema = Schema.Schema.Type<typeof StatefulPartialSchema>

export const StatefulSchema = (() => {
  const M0 = StatefulPartialSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['state'].every((key) => key in input)))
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

export type StatefulSchema = Schema.Schema.Type<typeof StatefulSchema>

export const VlanConfigPartialSchema = Schema.Union([
  (() => {
    const M0 = VLanConfigDot1QPartialSchema
    const M1 = Schema.Struct({ vlan_type: Schema.Literal('dot1q') })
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
  })(),
  (() => {
    const M0 = VLanConfigQinQPartialSchema
    const M1 = Schema.Struct({ vlan_type: Schema.Literal('qinq') })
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
  })(),
  (() => {
    const M0 = VLanConfigPortPartialSchema
    const M1 = Schema.Struct({ vlan_type: Schema.Literal('port') })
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
  })(),
]).annotate({
  description:
    'The vlan configuration defines how the service\nis made available on the connection.',
})

export type VlanConfigPartialSchema = Schema.Schema.Type<typeof VlanConfigPartialSchema>
