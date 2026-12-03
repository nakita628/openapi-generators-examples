import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ApplySchema,
  CategorySchema,
  ChangelogSchema,
  CondensedProjectDataSchema,
  CustomPageSchema,
  DocSchemaPostSchema,
  DocSchemaResponseSchema,
  JobOpeningSchema,
  VersionSchema,
} from './components'

export const contract = {
  getApiRegistryUuid: oc
    .route({
      method: 'GET',
      path: '/api-registry/{uuid}',
      tags: ['API Registry'],
      summary: 'Retrieve an entry from the API Registry',
      description: "Get an API definition file that's been uploaded to ReadMe.",
      successDescription: 'Successfully retrieved API registry entry.',
    })
    .input(type({ uuid: type('string') }))
    .output(type({})),
  getApiSpecification: oc
    .route({
      method: 'GET',
      path: '/api-specification',
      tags: ['API Specification'],
      summary: 'Get metadata',
      description: 'Get API specification metadata.',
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
    summary: 'Upload specification',
    description:
      'Upload an API specification to ReadMe. Or, to use a newer solution see https://docs.readme.com/main/docs/rdme.',
    successStatus: 201,
    successDescription: 'The API specification was successfully uploaded.',
  }),
  putApiSpecificationId: oc
    .route({
      method: 'PUT',
      path: '/api-specification/{id}',
      tags: ['API Specification'],
      summary: 'Update specification',
      description: 'Update an API specification in ReadMe.',
      successDescription: 'The API specification was updated.',
    })
    .input(type({ id: type('string') })),
  deleteApiSpecificationId: oc
    .route({
      method: 'DELETE',
      path: '/api-specification/{id}',
      tags: ['API Specification'],
      summary: 'Delete specification',
      description: 'Delete an API specification in ReadMe.',
      successStatus: 204,
      successDescription: 'The API specification was deleted.',
    })
    .input(type({ id: type('string') })),
  getApply: oc
    .route({
      method: 'GET',
      path: '/apply',
      tags: ['Apply to ReadMe'],
      summary: 'Get open roles',
      description: "Returns all the roles we're hiring for at ReadMe!",
      successDescription: "All the roles that we're hiring for.",
    })
    .output(type(JobOpeningSchema).array()),
  postApply: oc
    .route({
      method: 'POST',
      path: '/apply',
      tags: ['Apply to ReadMe'],
      summary: 'Submit your application!',
      description:
        'This endpoint will let you apply to a job at ReadMe programatically, without having to go through our UI!',
      successDescription: 'You did it!',
    })
    .input(ApplySchema),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['Categories'],
      summary: 'Get all categories',
      description: 'Returns all the categories for a specified version.',
      successDescription: 'The list of categories.',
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
  postCategories: oc
    .route({
      method: 'POST',
      path: '/categories',
      tags: ['Categories'],
      summary: 'Create category',
      description: 'Create a new category inside of this project.',
      successStatus: 201,
      successDescription: 'The category has successfully been created.',
    })
    .input(type(CategorySchema).and('unknown')),
  getCategoriesSlug: oc
    .route({
      method: 'GET',
      path: '/categories/{slug}',
      tags: ['Categories'],
      summary: 'Get category',
      description: 'Returns the category with this slug.',
      successDescription: 'The category exists and has been returned.',
    })
    .input(type({ slug: type('string') })),
  putCategoriesSlug: oc
    .route({
      method: 'PUT',
      path: '/categories/{slug}',
      tags: ['Categories'],
      summary: 'Update category',
      description: 'Change the properties of a category.',
      successDescription: 'The category was successfully updated.',
    })
    .input(
      type({
        slug: type('string'),
        'title?': type('string').describe(
          'A short title for the category. This is what will show in the sidebar.',
        ),
        'type?': type("'reference' | 'guide'").describe(
          'A category can be part of your reference or guide documentation, which is determined by this field.',
        ),
      }),
    ),
  deleteCategoriesSlug: oc
    .route({
      method: 'DELETE',
      path: '/categories/{slug}',
      tags: ['Categories'],
      summary: 'Delete category',
      description:
        'Delete the category with this slug.\n>⚠️Heads Up!\n> This will also delete all of the docs within this category.',
      successStatus: 204,
      successDescription: 'The category was deleted.',
    })
    .input(type({ slug: type('string') })),
  getCategoriesSlugDocs: oc
    .route({
      method: 'GET',
      path: '/categories/{slug}/docs',
      tags: ['Categories'],
      summary: 'Get docs for category',
      description: 'Returns the docs and children docs within this category.',
      successDescription: 'The category exists and all of the docs have been returned.',
    })
    .input(type({ slug: type('string') })),
  getChangelogs: oc
    .route({
      method: 'GET',
      path: '/changelogs',
      tags: ['Changelog'],
      summary: 'Get changelogs',
      description: 'Returns a list of changelogs.',
      successDescription: 'The list of changelogs.',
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
      description: 'Create a new changelog entry.',
      successStatus: 201,
      successDescription: 'The changelog was successfully created.',
    })
    .input(ChangelogSchema),
  getChangelogsSlug: oc
    .route({
      method: 'GET',
      path: '/changelogs/{slug}',
      tags: ['Changelog'],
      summary: 'Get changelog',
      description: 'Returns the changelog with this slug.',
      successDescription: 'The changelog exists and has been returned.',
    })
    .input(type({ slug: type('string') })),
  putChangelogsSlug: oc
    .route({
      method: 'PUT',
      path: '/changelogs/{slug}',
      tags: ['Changelog'],
      summary: 'Update changelog',
      description: 'Update a changelog with this slug.',
      successDescription: 'The changelog was successfully updated.',
    })
    .input(
      type({
        slug: type('string'),
        title: type('string').describe('Title of the changelog.'),
        'type?': type("'' | 'added' | 'fixed' | 'improved' | 'deprecated' | 'removed'"),
        body: type('string').describe('Body content of the changelog.'),
        'hidden?': type('boolean').describe('Visibility of the changelog.'),
      }),
    ),
  deleteChangelogsSlug: oc
    .route({
      method: 'DELETE',
      path: '/changelogs/{slug}',
      tags: ['Changelog'],
      summary: 'Delete changelog',
      description: 'Delete the changelog with this slug.',
      successStatus: 204,
      successDescription: 'The changelog was successfully updated.',
    })
    .input(type({ slug: type('string') })),
  getCustompages: oc
    .route({
      method: 'GET',
      path: '/custompages',
      tags: ['Custom Pages'],
      summary: 'Get custom pages',
      description: 'Returns a list of custom pages.',
      successDescription: 'The list of custom pages.',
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
      description: 'Create a new custom page inside of this project.',
      successStatus: 201,
      successDescription: 'The custom page was successfully created.',
    })
    .input(CustomPageSchema),
  getCustompagesSlug: oc
    .route({
      method: 'GET',
      path: '/custompages/{slug}',
      tags: ['Custom Pages'],
      summary: 'Get custom page',
      description: 'Returns the custom page with this slug.',
      successDescription: 'The custom page exists and has been returned.',
    })
    .input(type({ slug: type('string') })),
  putCustompagesSlug: oc
    .route({
      method: 'PUT',
      path: '/custompages/{slug}',
      tags: ['Custom Pages'],
      summary: 'Update custom page',
      description: 'Update a custom page with this slug.',
      successDescription: 'The custom page was successfully updated.',
    })
    .input(
      type({
        slug: type('string'),
        title: type('string').describe('Title of the custom page.'),
        'body?': type('string').describe('Body formatted in Markdown (displayed by default).'),
        'html?': type('string').describe(
          'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
        ),
        'htmlmode?': type('boolean').describe(
          '**true** if `html` should be displayed, **false** if `body` should be displayed.',
        ),
        'hidden?': type('boolean').describe('Visibility of the custom page.'),
      }),
    ),
  deleteCustompagesSlug: oc
    .route({
      method: 'DELETE',
      path: '/custompages/{slug}',
      tags: ['Custom Pages'],
      summary: 'Delete custom page',
      description: 'Delete the custom page with this slug.',
      successStatus: 204,
      successDescription: 'The custom page was successfully updated.',
    })
    .input(type({ slug: type('string') })),
  getDocsSlug: oc
    .route({
      method: 'GET',
      path: '/docs/{slug}',
      tags: ['Docs'],
      summary: 'Get doc',
      description: 'Returns the doc with this slug.',
      successDescription: 'The doc exists and has been returned.',
    })
    .input(type({ slug: type('string') }))
    .output(DocSchemaResponseSchema),
  putDocsSlug: oc
    .route({
      method: 'PUT',
      path: '/docs/{slug}',
      tags: ['Docs'],
      summary: 'Update doc',
      description: 'Update a doc with this slug.',
      successDescription: 'The doc was successfully updated.',
    })
    .input(
      type({
        slug: type('string'),
        'title?': type('string').describe('Title of the page.'),
        'type?': type("'basic' | 'error' | 'link'").describe(
          'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
        ),
        'body?': type('string').describe(
          'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
        ),
        'category?': type('string').describe(
          'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
        ),
        'hidden?': type('boolean').describe('Visibility of the page.'),
        'order?': type('number.integer').describe(
          'The position of the page in your project sidebar.',
        ),
        'parentDoc?': type('string').describe("The parent doc's ID, if the page is a subpage."),
        'error?': type({
          'code?': type('string').describe('The error code for docs with the "error" type.'),
        }),
        'categorySlug?': type('string').describe(
          'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
        ),
        'parentDocSlug?': type('string').describe(
          'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
        ),
      }),
    )
    .output(DocSchemaResponseSchema),
  deleteDocsSlug: oc
    .route({
      method: 'DELETE',
      path: '/docs/{slug}',
      tags: ['Docs'],
      summary: 'Delete doc',
      description: 'Delete the doc with this slug.',
      successStatus: 204,
      successDescription: 'The doc was successfully updated.',
    })
    .input(type({ slug: type('string') })),
  getDocsSlugProduction: oc
    .route({
      method: 'GET',
      path: '/docs/{slug}/production',
      tags: ['Docs'],
      summary: 'Get production doc',
      description:
        'This is intended for use by enterprise users with staging enabled. This endpoint will return the live version of your document, whereas the standard endpoint will always return staging.',
      successDescription: 'The doc exists and has been returned.',
    })
    .input(type({ slug: type('string') }))
    .output(DocSchemaResponseSchema),
  postDocs: oc
    .route({
      method: 'POST',
      path: '/docs',
      tags: ['Docs'],
      summary: 'Create doc',
      description: 'Create a new doc inside of this project.',
      successStatus: 201,
      successDescription: 'The doc was successfully created.',
    })
    .input(DocSchemaPostSchema)
    .output(DocSchemaResponseSchema),
  postDocsSearch: oc
    .route({
      method: 'POST',
      path: '/docs/search',
      tags: ['Docs'],
      summary: 'Search docs',
      description: 'Returns all docs that match the search.',
      successDescription: 'The search was successful and results were returned.',
    })
    .input(type({ search: type('string') })),
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Projects'],
      summary: 'Get metadata about the current project',
      description: 'Returns project data for the API key.',
      successDescription: 'Project data',
    })
    .output(CondensedProjectDataSchema),
  getSchema: oc
    .route({
      method: 'GET',
      path: '/schema',
      tags: ['API Specification'],
      summary: 'Get our OpenAPI Definition',
      description: 'Returns a copy of our OpenAPI Definition.',
      successDescription: 'OpenAPI Definition data',
    })
    .output(type('unknown')),
  getVersion: oc.route({
    method: 'GET',
    path: '/version',
    tags: ['Version'],
    summary: 'Get versions',
    description: 'Retrieve a list of versions associated with a project API key.',
    successDescription: 'A list of versions.',
  }),
  postVersion: oc
    .route({
      method: 'POST',
      path: '/version',
      tags: ['Version'],
      summary: 'Create version',
      description: 'Create a new version.',
      successDescription: 'The version was successfully created.',
    })
    .input(VersionSchema),
  getVersionVersionId: oc
    .route({
      method: 'GET',
      path: '/version/{versionId}',
      tags: ['Version'],
      summary: 'Get version',
      description: 'Returns the version with this version ID.',
      successDescription: 'The version exists and has been returned.',
    })
    .input(type({ versionId: type('string') })),
  putVersionVersionId: oc
    .route({
      method: 'PUT',
      path: '/version/{versionId}',
      tags: ['Version'],
      summary: 'Update version',
      description: 'Update an existing version.',
      successDescription: 'The version was successfully updated.',
    })
    .input(
      type({
        versionId: type('string'),
        version: type('string').describe('Semantic Version'),
        'codename?': type('string').describe('Dubbed name of version.'),
        from: type('string').describe('Semantic Version to use as the base fork.'),
        'is_stable?': type('boolean').describe('Should this be the **main** version?'),
        'is_beta?': type('boolean'),
        'is_hidden?': type('boolean').describe('Should this be publically accessible?'),
        'is_deprecated?': type('boolean').describe(
          'Should this be deprecated? Only allowed in PUT operations.',
        ),
      }),
    ),
  deleteVersionVersionId: oc
    .route({
      method: 'DELETE',
      path: '/version/{versionId}',
      tags: ['Version'],
      summary: 'Delete version',
      description: 'Delete a version',
      successDescription: 'The version was successfully deleted.',
    })
    .input(type({ versionId: type('string') })),
}
