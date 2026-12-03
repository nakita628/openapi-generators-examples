import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const BaseErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'An error code unique to the error received.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason why the error occured.' }),
  ),
  suggestion: Schema.optionalKey(
    Schema.String.annotate({ description: 'A helpful suggestion for how to alleviate the error.' }),
  ),
  docs: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'A [ReadMe Metrics](https://readme.com/metrics/) log URL where you can see more information the request that you made. If we have metrics URLs unavailable for your request, this URL will be a URL to our API Reference.',
      jsonSchemaExamples: ['https://docs.readme.com/logs/6883d0ee-cf79-447a-826f-a48f7d5bdf5f'],
    }),
  ),
  help: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Information on where you can receive additional assistance from our wonderful support team.',
      jsonSchemaExamples: ['If you need help, email support@readme.io'],
    }),
  ),
  poem: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A short poem we wrote you about your error.',
      jsonSchemaExamples: [
        [
          "If you're seeing this error,",
          "Things didn't quite go the way we hoped.",
          'When we tried to process your request,',
          "Maybe trying again it'll work—who knows!",
        ],
      ],
    }),
  ),
})

export type BaseErrorSchema = Schema.Schema.Type<typeof BaseErrorSchema>

export const ApplySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('Your Name')))
    .annotate({ description: 'Your full name' }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/))
    .pipe(Schema.withDecodingDefault(Effect.succeed('you@example.com')))
    .annotate({ description: 'A valid email we can reach you at.' }),
  job: Schema.Literals([
    'Front End Engineer',
    'Full Stack Engineer',
    'Head of Product',
    'Head of Solutions Engineering',
    'Product Designer',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Front End Engineer')))
    .annotate({ description: "The job you're looking to apply for (https://readme.com/careers)." }),
  pronouns: Schema.optionalKey(
    Schema.String.annotate({ description: 'Learn more at https://lgbtlifecenter.org/pronouns/' }),
  ),
  linkedin: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'What have you been up to the past few years?',
    }),
  ),
  github: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Or Bitbucket, Gitlab or anywhere else your code is hosted!',
    }),
  ),
  coverLetter: Schema.optionalKey(
    Schema.String.annotate({ description: 'What should we know about you?' }),
  ),
  dontReallyApply: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Want to play with the API but not actually apply? Set this to true.',
  }),
})

export type ApplySchema = Schema.Schema.Type<typeof ApplySchema>

export const CategorySchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short title for the category. This is what will show in the sidebar.',
    }),
  ),
  type: Schema.Literals(['reference', 'guide'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('guide')))
    .annotate({
      description:
        'A category can be part of your reference or guide documentation, which is determined by this field.',
    }),
})

export type CategorySchema = Schema.Schema.Type<typeof CategorySchema>

export const ChangelogSchema = Schema.Struct({
  title: Schema.String.annotate({ description: 'Title of the changelog.' }),
  type: Schema.Literals(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']).pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ),
  body: Schema.String.annotate({ description: 'Body content of the changelog.' }),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Visibility of the changelog.',
  }),
})

export type ChangelogSchema = Schema.Schema.Type<typeof ChangelogSchema>

export const CondensedProjectDataSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  subdomain: Schema.optionalKey(Schema.String),
  jwtSecret: Schema.optionalKey(Schema.String),
  baseUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The base URL for the project. If the project is not running under a custom domain, it will be `https://projectSubdomain.readme.io`, otherwise it can either be or `https://example.com` or, in the case of an enterprise child project `https://example.com/projectSubdomain`.',
    }),
  ),
  plan: Schema.optionalKey(Schema.String),
})

export type CondensedProjectDataSchema = Schema.Schema.Type<typeof CondensedProjectDataSchema>

export const CustomPageSchema = Schema.Struct({
  title: Schema.String.annotate({ description: 'Title of the custom page.' }),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body formatted in Markdown (displayed by default).' }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
    }),
  ),
  htmlmode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '**true** if `html` should be displayed, **false** if `body` should be displayed.',
  }),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Visibility of the custom page.',
  }),
})

export type CustomPageSchema = Schema.Schema.Type<typeof CustomPageSchema>

export const DocSchemaPostSchema = Schema.Union([Schema.Unknown, Schema.Unknown])

export type DocSchemaPostSchema = Schema.Schema.Type<typeof DocSchemaPostSchema>

export const DocSchemaPutSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the page.' })),
  type: Schema.optionalKey(
    Schema.Literals(['basic', 'error', 'link']).annotate({
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
    }),
  ),
  hidden: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Visibility of the page.' })),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The position of the page in your project sidebar.',
      jsonSchemaExamples: [999],
    }),
  ),
  parentDoc: Schema.optionalKey(
    Schema.String.annotate({ description: "The parent doc's ID, if the page is a subpage." }),
  ),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({ description: 'The error code for docs with the "error" type.' }),
      ),
    }),
  ),
  categorySlug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
    }),
  ),
  parentDocSlug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
    }),
  ),
})

export type DocSchemaPutSchema = Schema.Schema.Type<typeof DocSchemaPutSchema>

export const DocSchemaResponseSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the page.' })),
  type: Schema.optionalKey(
    Schema.Literals(['basic', 'error', 'link']).annotate({
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
    }),
  ),
  hidden: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Visibility of the page.' })),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The position of the page in your project sidebar.',
      jsonSchemaExamples: [999],
    }),
  ),
  parentDoc: Schema.optionalKey(
    Schema.String.annotate({ description: "The parent doc's ID, if the page is a subpage." }),
  ),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({ description: 'The error code for docs with the "error" type.' }),
      ),
    }),
  ),
})

export type DocSchemaResponseSchema = Schema.Schema.Type<typeof DocSchemaResponseSchema>

export const VersionSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Semantic Version' }),
  codename: Schema.optionalKey(Schema.String.annotate({ description: 'Dubbed name of version.' })),
  from: Schema.String.annotate({ description: 'Semantic Version to use as the base fork.' }),
  is_stable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should this be the **main** version?' }),
  ),
  is_beta: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  is_hidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should this be publically accessible?' }),
  ),
  is_deprecated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should this be deprecated? Only allowed in PUT operations.',
    }),
  ),
})

export type VersionSchema = Schema.Schema.Type<typeof VersionSchema>

export const JobOpeningSchema = Schema.Struct({
  slug: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A slugified version of the job opening title.',
      jsonSchemaExamples: ['api-engineer'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The job opening position.',
      jsonSchemaExamples: ['API Engineer'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for this open position. This content is formatted as HTML.',
    }),
  ),
  pullquote: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short pullquote for the open position.',
      jsonSchemaExamples: ['Deeply knowledgeable of the web, HTTP, and the API space.'],
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Where this position is located at.',
      jsonSchemaExamples: ['Remote'],
    }),
  ),
  department: Schema.optionalKey(
    Schema.String.annotate({
      description: "The internal organization you'll be working in.",
      jsonSchemaExamples: ['Engineering'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The place where you can apply for the position!',
    }),
  ),
})

export type JobOpeningSchema = Schema.Schema.Type<typeof JobOpeningSchema>

export const ErrorAPIKEYEMPTYSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('APIKEY_EMPTY'))),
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

export type ErrorAPIKEYEMPTYSchema = Schema.Schema.Type<typeof ErrorAPIKEYEMPTYSchema>

export const ErrorAPIKEYMISMATCHSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('APIKEY_MISMATCH'))),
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

export type ErrorAPIKEYMISMATCHSchema = Schema.Schema.Type<typeof ErrorAPIKEYMISMATCHSchema>

export const ErrorAPIKEYNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('APIKEY_NOTFOUND'))),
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

export type ErrorAPIKEYNOTFOUNDSchema = Schema.Schema.Type<typeof ErrorAPIKEYNOTFOUNDSchema>

export const ErrorAPPLYINVALIDEMAILSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('APPLY_INVALID_EMAIL'))),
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

export type ErrorAPPLYINVALIDEMAILSchema = Schema.Schema.Type<typeof ErrorAPPLYINVALIDEMAILSchema>

export const ErrorAPPLYINVALIDJOBSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('APPLY_INVALID_JOB'))),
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

export type ErrorAPPLYINVALIDJOBSchema = Schema.Schema.Type<typeof ErrorAPPLYINVALIDJOBSchema>

export const ErrorAPPLYINVALIDNAMESchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('APPLY_INVALID_NAME'))),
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

export type ErrorAPPLYINVALIDNAMESchema = Schema.Schema.Type<typeof ErrorAPPLYINVALIDNAMESchema>

export const ErrorCATEGORYINVALIDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CATEGORY_INVALID'))),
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

export type ErrorCATEGORYINVALIDSchema = Schema.Schema.Type<typeof ErrorCATEGORYINVALIDSchema>

export const ErrorCATEGORYNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CATEGORY_NOTFOUND'))),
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

export type ErrorCATEGORYNOTFOUNDSchema = Schema.Schema.Type<typeof ErrorCATEGORYNOTFOUNDSchema>

export const ErrorCHANGELOGINVALIDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CHANGELOG_INVALID'))),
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

export type ErrorCHANGELOGINVALIDSchema = Schema.Schema.Type<typeof ErrorCHANGELOGINVALIDSchema>

export const ErrorCHANGELOGNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CHANGELOG_NOTFOUND'))),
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

export type ErrorCHANGELOGNOTFOUNDSchema = Schema.Schema.Type<typeof ErrorCHANGELOGNOTFOUNDSchema>

export const ErrorCUSTOMPAGEINVALIDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CUSTOMPAGE_INVALID'))),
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

export type ErrorCUSTOMPAGEINVALIDSchema = Schema.Schema.Type<typeof ErrorCUSTOMPAGEINVALIDSchema>

export const ErrorCUSTOMPAGENOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CUSTOMPAGE_NOTFOUND'))),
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

export type ErrorCUSTOMPAGENOTFOUNDSchema = Schema.Schema.Type<typeof ErrorCUSTOMPAGENOTFOUNDSchema>

export const ErrorDOCINVALIDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DOC_INVALID'))),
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

export type ErrorDOCINVALIDSchema = Schema.Schema.Type<typeof ErrorDOCINVALIDSchema>

export const ErrorDOCNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DOC_NOTFOUND'))),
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

export type ErrorDOCNOTFOUNDSchema = Schema.Schema.Type<typeof ErrorDOCNOTFOUNDSchema>

export const ErrorENDPOINTNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ENDPOINT_NOTFOUND'))),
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

export type ErrorENDPOINTNOTFOUNDSchema = Schema.Schema.Type<typeof ErrorENDPOINTNOTFOUNDSchema>

export const ErrorINTERNALERRORSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('INTERNAL_ERROR'))),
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

export type ErrorINTERNALERRORSchema = Schema.Schema.Type<typeof ErrorINTERNALERRORSchema>

export const ErrorPROJECTNEEDSSTAGINGSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('PROJECT_NEEDSSTAGING'))),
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

export type ErrorPROJECTNEEDSSTAGINGSchema = Schema.Schema.Type<
  typeof ErrorPROJECTNEEDSSTAGINGSchema
>

export const ErrorPROJECTNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('PROJECT_NOTFOUND'))),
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

export type ErrorPROJECTNOTFOUNDSchema = Schema.Schema.Type<typeof ErrorPROJECTNOTFOUNDSchema>

export const ErrorRATELIMITEDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('RATE_LIMITED'))),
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

export type ErrorRATELIMITEDSchema = Schema.Schema.Type<typeof ErrorRATELIMITEDSchema>

export const ErrorREGISTRYINVALIDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('REGISTRY_INVALID'))),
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

export type ErrorREGISTRYINVALIDSchema = Schema.Schema.Type<typeof ErrorREGISTRYINVALIDSchema>

export const ErrorREGISTRYNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('REGISTRY_NOTFOUND'))),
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

export type ErrorREGISTRYNOTFOUNDSchema = Schema.Schema.Type<typeof ErrorREGISTRYNOTFOUNDSchema>

export const ErrorSPECFILEEMPTYSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('SPEC_FILE_EMPTY'))),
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

export type ErrorSPECFILEEMPTYSchema = Schema.Schema.Type<typeof ErrorSPECFILEEMPTYSchema>

export const ErrorSPECIDDUPLICATESchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('SPEC_ID_DUPLICATE'))),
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

export type ErrorSPECIDDUPLICATESchema = Schema.Schema.Type<typeof ErrorSPECIDDUPLICATESchema>

export const ErrorSPECIDINVALIDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('SPEC_ID_INVALID'))),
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

export type ErrorSPECIDINVALIDSchema = Schema.Schema.Type<typeof ErrorSPECIDINVALIDSchema>

export const ErrorSPECINVALIDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('SPEC_INVALID'))),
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

export type ErrorSPECINVALIDSchema = Schema.Schema.Type<typeof ErrorSPECINVALIDSchema>

export const ErrorSPECINVALIDSCHEMASchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('SPEC_INVALID_SCHEMA'))),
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

export type ErrorSPECINVALIDSCHEMASchema = Schema.Schema.Type<typeof ErrorSPECINVALIDSCHEMASchema>

export const ErrorSPECNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('SPEC_NOTFOUND'))),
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

export type ErrorSPECNOTFOUNDSchema = Schema.Schema.Type<typeof ErrorSPECNOTFOUNDSchema>

export const ErrorSPECTIMEOUTSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('SPEC_TIMEOUT'))),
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

export type ErrorSPECTIMEOUTSchema = Schema.Schema.Type<typeof ErrorSPECTIMEOUTSchema>

export const ErrorSPECVERSIONNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('SPEC_VERSION_NOTFOUND'))),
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

export type ErrorSPECVERSIONNOTFOUNDSchema = Schema.Schema.Type<
  typeof ErrorSPECVERSIONNOTFOUNDSchema
>

export const ErrorUNEXPECTEDERRORSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UNEXPECTED_ERROR'))),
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

export type ErrorUNEXPECTEDERRORSchema = Schema.Schema.Type<typeof ErrorUNEXPECTEDERRORSchema>

export const ErrorVERSIONCANTDEMOTESTABLESchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('VERSION_CANT_DEMOTE_STABLE')),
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

export type ErrorVERSIONCANTDEMOTESTABLESchema = Schema.Schema.Type<
  typeof ErrorVERSIONCANTDEMOTESTABLESchema
>

export const ErrorVERSIONCANTREMOVESTABLESchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('VERSION_CANT_REMOVE_STABLE')),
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

export type ErrorVERSIONCANTREMOVESTABLESchema = Schema.Schema.Type<
  typeof ErrorVERSIONCANTREMOVESTABLESchema
>

export const ErrorVERSIONDUPLICATESchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('VERSION_DUPLICATE'))),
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

export type ErrorVERSIONDUPLICATESchema = Schema.Schema.Type<typeof ErrorVERSIONDUPLICATESchema>

export const ErrorVERSIONEMPTYSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('VERSION_EMPTY'))),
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

export type ErrorVERSIONEMPTYSchema = Schema.Schema.Type<typeof ErrorVERSIONEMPTYSchema>

export const ErrorVERSIONFORKEMPTYSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('VERSION_FORK_EMPTY'))),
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

export type ErrorVERSIONFORKEMPTYSchema = Schema.Schema.Type<typeof ErrorVERSIONFORKEMPTYSchema>

export const ErrorVERSIONFORKNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('VERSION_FORK_NOTFOUND'))),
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

export type ErrorVERSIONFORKNOTFOUNDSchema = Schema.Schema.Type<
  typeof ErrorVERSIONFORKNOTFOUNDSchema
>

export const ErrorVERSIONINVALIDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('VERSION_INVALID'))),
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

export type ErrorVERSIONINVALIDSchema = Schema.Schema.Type<typeof ErrorVERSIONINVALIDSchema>

export const ErrorVERSIONNOTFOUNDSchema = (() => {
  const M0 = BaseErrorSchema
  const M1 = Schema.Struct({
    error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('VERSION_NOTFOUND'))),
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

export type ErrorVERSIONNOTFOUNDSchema = Schema.Schema.Type<typeof ErrorVERSIONNOTFOUNDSchema>
