import { type } from 'arktype'

export const ChangelogSchema = type({
  body: type('string').describe('Body content of the changelog'),
  'hidden?': type('boolean').describe('Visibility of the changelog'),
  title: type('string').describe('Title of the changelog'),
  'type?': "'' | 'added' | 'fixed' | 'improved' | 'deprecated' | 'removed'",
})

export type ChangelogSchema = typeof ChangelogSchema.infer

export const CustomPageSchema = type({
  'body?': type('string').describe('Body formatted in Markdown (displayed by default).'),
  'hidden?': type('boolean').describe('Visibility of the custom page'),
  'html?': type('string').describe(
    'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
  ),
  'htmlmode?': type('boolean').describe(
    '**true** if `html` should be displayed, **false** if `body` should be displayed.',
  ),
  title: type('string').describe('Title of the custom page'),
})

export type CustomPageSchema = typeof CustomPageSchema.infer

export const DocSchema = type({
  'body?': type('string').describe(
    'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
  ),
  category: type('string').describe(
    'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
  ),
  'hidden?': type('boolean').describe('Visibility of the page'),
  'parentDoc?': type('string').describe(
    'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
  ),
  title: type('string').describe('Title of the page'),
  'type?': type("'basic' | 'error' | 'link'").describe(
    'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
  ),
})

export type DocSchema = typeof DocSchema.infer

export const VersionSchema = type({
  'codename?': type('string').describe('Dubbed name of version'),
  from: type('string').describe('Semantic Version to use as the base fork'),
  'is_beta?': 'boolean',
  'is_deprecated?': type('boolean').describe(
    'Should this be deprecated? Only allowed in PUT operations',
  ),
  'is_hidden?': type('boolean').describe('Should this be publically accessible?'),
  'is_stable?': type('boolean').describe('Should this be the **main** version'),
  version: type('string').describe('Semantic Version'),
})

export type VersionSchema = typeof VersionSchema.infer
