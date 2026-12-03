import { Effect, Schema } from 'effect'

export const ChangelogSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Body content of the changelog' }),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Visibility of the changelog',
  }),
  title: Schema.String.annotate({ description: 'Title of the changelog' }),
  type: Schema.Literals(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']).pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ),
})

export type ChangelogSchema = Schema.Schema.Type<typeof ChangelogSchema>

export const CustomPageSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body formatted in Markdown (displayed by default).' }),
  ),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Visibility of the custom page',
  }),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
    }),
  ),
  htmlmode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '**true** if `html` should be displayed, **false** if `body` should be displayed.',
  }),
  title: Schema.String.annotate({ description: 'Title of the custom page' }),
})

export type CustomPageSchema = Schema.Schema.Type<typeof CustomPageSchema>

export const DocSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
    }),
  ),
  category: Schema.String.annotate({
    description:
      'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
  }),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Visibility of the page',
  }),
  parentDoc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
    }),
  ),
  title: Schema.String.annotate({ description: 'Title of the page' }),
  type: Schema.optionalKey(
    Schema.Literals(['basic', 'error', 'link']).annotate({
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
    }),
  ),
})

export type DocSchema = Schema.Schema.Type<typeof DocSchema>

export const VersionSchema = Schema.Struct({
  codename: Schema.optionalKey(Schema.String.annotate({ description: 'Dubbed name of version' })),
  from: Schema.String.annotate({ description: 'Semantic Version to use as the base fork' }),
  is_beta: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  is_deprecated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should this be deprecated? Only allowed in PUT operations',
    }),
  ),
  is_hidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should this be publically accessible?' }),
  ),
  is_stable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should this be the **main** version' }),
  ),
  version: Schema.String.annotate({ description: 'Semantic Version' }),
})

export type VersionSchema = Schema.Schema.Type<typeof VersionSchema>
