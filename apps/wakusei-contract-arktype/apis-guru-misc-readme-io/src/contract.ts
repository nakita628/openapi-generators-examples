import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ChangelogSchema, CustomPageSchema, DocSchema, VersionSchema } from './components'

export const contract = {
  get: oc.route({
    method: 'GET',
    path: '/',
    tags: ['Projects'],
    summary: 'Get metadata about the current project',
    description: 'Returns project data for API key',
    successDescription: 'Project data',
  }),
  getApiSpecification: oc
    .route({
      method: 'GET',
      path: '/api-specification',
      tags: ['API Specification'],
      description: 'Get API specification metadata',
      successDescription: 'Successfully retrieved API specification metadata.',
    })
    .input(
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
  postApiSpecification: oc.route({
    method: 'POST',
    path: '/api-specification',
    tags: ['API Specification'],
    description:
      'Upload an API specification to ReadMe. Or, to use a newer solution see https://docs.readme.com/guides/docs/automatically-sync-api-specification-with-github',
    successStatus: 201,
    successDescription: 'The API specification successfully imported',
  }),
  putApiSpecificationId: oc
    .route({
      method: 'PUT',
      path: '/api-specification/{id}',
      tags: ['API Specification'],
      description: 'Update an API specification in ReadMe',
      successDescription: 'The API specification was updated',
    })
    .input(type({ id: type('string') })),
  deleteApiSpecificationId: oc
    .route({
      method: 'DELETE',
      path: '/api-specification/{id}',
      tags: ['API Specification'],
      description: 'Delete an API specification in ReadMe',
      successStatus: 204,
      successDescription: 'The API specification was deleted',
    })
    .input(type({ id: type('string') })),
  getCategoriesSlug: oc
    .route({
      method: 'GET',
      path: '/categories/{slug}',
      tags: ['Categories'],
      summary: 'Get category',
      description: 'Returns the category with this slug',
      successDescription: 'The category exists and has been returned',
    })
    .input(type({ slug: type('string') })),
  getCategoriesSlugDocs: oc
    .route({
      method: 'GET',
      path: '/categories/{slug}/docs',
      tags: ['Categories'],
      summary: 'Get docs for category',
      description: 'Returns the docs and children docs within this category',
      successDescription: 'The category exists and all of the docs have been returned',
    })
    .input(type({ slug: type('string') })),
  getChangelogs: oc
    .route({
      method: 'GET',
      path: '/changelogs',
      tags: ['Changelog'],
      summary: 'Get changelogs',
      description: 'Returns a list of changelogs associated with the project API key',
    })
    .input(
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
  postChangelogs: oc
    .route({
      method: 'POST',
      path: '/changelogs',
      tags: ['Changelog'],
      summary: 'Create changelog',
      description: 'Create a new changelog inside of this project',
      successStatus: 201,
      successDescription: 'The changelog has successfully been created',
    })
    .input(ChangelogSchema),
  getChangelogsSlug: oc
    .route({
      method: 'GET',
      path: '/changelogs/{slug}',
      tags: ['Changelog'],
      summary: 'Get changelog',
      description: 'Returns the changelog with this slug',
      successDescription: 'The changelog exists and has been returned',
    })
    .input(type({ slug: type('string') })),
  putChangelogsSlug: oc
    .route({
      method: 'PUT',
      path: '/changelogs/{slug}',
      tags: ['Changelog'],
      summary: 'Update changelog',
      description: 'Update a changelog with this slug',
      successDescription: 'The changelog has successfully been updated',
    })
    .input(
      type({
        slug: type('string'),
        body: type('string').describe('Body content of the changelog'),
        'hidden?': type('boolean').describe('Visibility of the changelog'),
        title: type('string').describe('Title of the changelog'),
        'type?': type("'' | 'added' | 'fixed' | 'improved' | 'deprecated' | 'removed'"),
      }),
    ),
  deleteChangelogsSlug: oc
    .route({
      method: 'DELETE',
      path: '/changelogs/{slug}',
      tags: ['Changelog'],
      summary: 'Delete changelog',
      description: 'Delete the changelog with this slug',
      successStatus: 204,
      successDescription: 'The changelog has successfully been updated',
    })
    .input(type({ slug: type('string') })),
  getCustompages: oc
    .route({
      method: 'GET',
      path: '/custompages',
      tags: ['Custom Pages'],
      summary: 'Get custom pages',
      description: 'Returns a list of custom pages associated with the project API key',
    })
    .input(
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
  postCustompages: oc
    .route({
      method: 'POST',
      path: '/custompages',
      tags: ['Custom Pages'],
      summary: 'Create custom page',
      description: 'Create a new custom page inside of this project',
      successStatus: 201,
      successDescription: 'The custom page has successfully been created',
    })
    .input(CustomPageSchema),
  getCustompagesSlug: oc
    .route({
      method: 'GET',
      path: '/custompages/{slug}',
      tags: ['Custom Pages'],
      summary: 'Get custom page',
      description: 'Returns the custom page with this slug',
      successDescription: 'The custom page exists and has been returned',
    })
    .input(type({ slug: type('string') })),
  putCustompagesSlug: oc
    .route({
      method: 'PUT',
      path: '/custompages/{slug}',
      tags: ['Custom Pages'],
      summary: 'Update custom page',
      description: 'Update a custom page with this slug',
      successDescription: 'The custom page has successfully been updated',
    })
    .input(
      type({
        slug: type('string'),
        'body?': type('string').describe('Body formatted in Markdown (displayed by default).'),
        'hidden?': type('boolean').describe('Visibility of the custom page'),
        'html?': type('string').describe(
          'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
        ),
        'htmlmode?': type('boolean').describe(
          '**true** if `html` should be displayed, **false** if `body` should be displayed.',
        ),
        title: type('string').describe('Title of the custom page'),
      }),
    ),
  deleteCustompagesSlug: oc
    .route({
      method: 'DELETE',
      path: '/custompages/{slug}',
      tags: ['Custom Pages'],
      summary: 'Delete custom page',
      description: 'Delete the custom page with this slug',
      successStatus: 204,
      successDescription: 'The custom page has successfully been updated',
    })
    .input(type({ slug: type('string') })),
  postDocs: oc
    .route({
      method: 'POST',
      path: '/docs',
      tags: ['Docs'],
      summary: 'Create doc',
      description: 'Create a new doc inside of this project',
      successStatus: 201,
      successDescription: 'The doc has successfully been created',
    })
    .input(DocSchema),
  postDocsSearch: oc
    .route({
      method: 'POST',
      path: '/docs/search',
      tags: ['Docs'],
      summary: 'Search docs',
      description: 'Returns all docs that match the search',
      successDescription: 'The search was successful and results were returned',
    })
    .input(type({ search: type('string') })),
  getDocsSlug: oc
    .route({
      method: 'GET',
      path: '/docs/{slug}',
      tags: ['Docs'],
      summary: 'Get doc',
      description: 'Returns the doc with this slug',
      successDescription: 'The doc exists and has been returned',
    })
    .input(type({ slug: type('string') })),
  putDocsSlug: oc
    .route({
      method: 'PUT',
      path: '/docs/{slug}',
      tags: ['Docs'],
      summary: 'Update doc',
      description: 'Update a doc with this slug',
      successDescription: 'The doc has successfully been updated',
    })
    .input(
      type({
        slug: type('string'),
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
      }),
    ),
  deleteDocsSlug: oc
    .route({
      method: 'DELETE',
      path: '/docs/{slug}',
      tags: ['Docs'],
      summary: 'Delete doc',
      description: 'Delete the doc with this slug',
      successStatus: 204,
      successDescription: 'The doc has successfully been updated',
    })
    .input(type({ slug: type('string') })),
  getErrors: oc.route({
    method: 'GET',
    path: '/errors',
    tags: ['Errors'],
    summary: 'Get errors',
    description: 'Returns with all of the error page types for this project',
    successDescription: 'An array of the errors',
  }),
  postSwagger: oc.route({
    method: 'POST',
    path: '/swagger',
    tags: ['Swagger'],
    description:
      'DEPRECATED. Instead use https://docs.readme.com/developers/reference/api-specification#uploadapispecification to upload a Swagger file to ReadMe',
    deprecated: true,
    successStatus: 201,
    successDescription: 'The Swagger file was successfully imported',
  }),
  putSwaggerId: oc
    .route({
      method: 'PUT',
      path: '/swagger/{id}',
      tags: ['Swagger'],
      description:
        'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#updateapispecification to update a Swagger file.',
      deprecated: true,
      successDescription: 'The Swagger file was successfully updated',
    })
    .input(type({ id: type('string') })),
  deleteSwaggerId: oc
    .route({
      method: 'DELETE',
      path: '/swagger/{id}',
      tags: ['Swagger'],
      description:
        'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#deleteapispecification to delete a Swagger file in ReadMe',
      deprecated: true,
      successStatus: 204,
      successDescription: 'The Swagger file was successfully deleted',
    })
    .input(type({ id: type('string') })),
  getVersion: oc.route({
    method: 'GET',
    path: '/version',
    tags: ['Version'],
    summary: 'Get versions',
    description: 'Retrieve a list of versions associated with a project API key',
    successDescription: 'JSON list of versions',
  }),
  postVersion: oc
    .route({
      method: 'POST',
      path: '/version',
      tags: ['Version'],
      summary: 'Create version',
      description: 'Create a new version',
      successDescription:
        'The model was successfully created and associated with the target project',
    })
    .input(VersionSchema),
  getVersionVersionId: oc
    .route({
      method: 'GET',
      path: '/version/{versionId}',
      tags: ['Version'],
      summary: 'Get version',
      description: 'Returns the version with this version ID',
      successDescription: 'JSON version model',
    })
    .input(type({ versionId: type('string') })),
  putVersionVersionId: oc
    .route({
      method: 'PUT',
      path: '/version/{versionId}',
      tags: ['Version'],
      summary: 'Update version',
      description: 'Update an existing version',
      successDescription: 'The target version was successfully updated',
    })
    .input(
      type({
        versionId: type('string'),
        'codename?': type('string').describe('Dubbed name of version'),
        from: type('string').describe('Semantic Version to use as the base fork'),
        'is_beta?': type('boolean'),
        'is_deprecated?': type('boolean').describe(
          'Should this be deprecated? Only allowed in PUT operations',
        ),
        'is_hidden?': type('boolean').describe('Should this be publically accessible?'),
        'is_stable?': type('boolean').describe('Should this be the **main** version'),
        version: type('string').describe('Semantic Version'),
      }),
    ),
  deleteVersionVersionId: oc
    .route({
      method: 'DELETE',
      path: '/version/{versionId}',
      tags: ['Version'],
      summary: 'Delete version',
      description: 'Delete a version',
      successDescription: 'The target version was successfully deleted',
    })
    .input(type({ versionId: type('string') })),
}
