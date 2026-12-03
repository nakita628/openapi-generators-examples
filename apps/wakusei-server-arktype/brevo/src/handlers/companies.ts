import { os } from '@orpc/server'
import { type } from 'arktype'
import { CompanySchema } from '../components'

export const getCompanies = os
  .route({
    method: 'GET',
    path: '/companies',
    tags: ['Companies'],
    summary: 'Get all Companies',
    description:
      'Retrieve a paginated list of companies with optional filtering, sorting, and search capabilities. Results are sorted by creation date in descending order by default, and can be filtered by attributes, linked contacts, linked deals, or modification/creation timestamps.',
    successDescription: 'Returns companies list with filters',
  })
  .input(
    type({
      'filters[attributes.name]?': type('string'),
      'linkedContactsIds?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'linkedDealsIds?': type('string'),
      'modifiedSince?': type('string'),
      'createdSince?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
      'sortBy?': type('string'),
    }),
  )
  .output(
    type({ 'items?': type(CompanySchema).array().describe('List of companies') }).describe(
      'List of companies',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanies = os
  .route({
    method: 'POST',
    path: '/companies',
    tags: ['Companies'],
    summary: 'Create a company',
    description:
      'Create a new CRM company with the specified name, attributes, and optional associations to contacts and deals. The company name is required, and you can optionally provide a country code when a phone number attribute is included.',
    successDescription: 'Created new Company',
  })
  .input(
    type({
      'attributes?': type({}).describe('Attributes for company creation'),
      'countryCode?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Country code if phone_number is passed in attributes.'),
      'linkedContactsIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Contact ids to be linked with company'),
      'linkedDealsIds?': type('string[]').describe('Deal ids to be linked with company'),
      name: type('string').describe('Name of company'),
    }),
  )
  .output(type({ id: type('string').describe('Unique company id') }).describe('Created company id'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesImport = os
  .route({
    method: 'POST',
    path: '/companies/import',
    tags: ['Companies'],
    summary: 'Import companies(creation and updation)',
    description: 'Import companies from a CSV file with mapping options.',
    successDescription: 'Successfully imported companies',
  })
  .output(type({ 'processId?': type('number.integer').describe('The ID of the import process') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesLinkUnlinkId = os
  .route({
    method: 'PATCH',
    path: '/companies/link-unlink/{id}',
    tags: ['Companies'],
    summary: 'Link and Unlink company with contact and deal',
    description:
      'Link or unlink contacts and deals with a specific company in a single request. You can simultaneously link new contacts/deals and unlink existing ones by providing the respective ID arrays in the request body.',
    successStatus: 204,
    successDescription: 'Successfully linked/unlinked contacts and deals with the company.',
  })
  .input(
    type({
      id: type('string'),
      'linkContactIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Contact ids for contacts to be linked with company'),
      'linkDealsIds?': type('string[]').describe('Deal ids for deals to be linked with company'),
      'unlinkContactIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Contact ids for contacts to be unlinked from company'),
      'unlinkDealsIds?': type('string[]').describe(
        'Deal ids for deals to be unlinked from company',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesId = os
  .route({
    method: 'GET',
    path: '/companies/{id}',
    tags: ['Companies'],
    summary: 'Get a company',
    description:
      'Retrieve the full details of a single company by its identifier, including its attributes, linked contacts, and linked deals. Returns a 404 error if the company does not exist, or a 403 error if the user lacks permission to view the company.',
    successDescription: 'Returns the Company',
  })
  .input(type({ id: type('string') }))
  .output(CompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompaniesId = os
  .route({
    method: 'DELETE',
    path: '/companies/{id}',
    tags: ['Companies'],
    summary: 'Delete a company',
    description:
      'Permanently delete a company by its identifier. The requesting user must be the company owner or have manage permission on companies; otherwise, a 403 Forbidden error is returned.',
    successStatus: 204,
    successDescription: 'When company deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesId = os
  .route({
    method: 'PATCH',
    path: '/companies/{id}',
    tags: ['Companies'],
    summary: 'Update a company',
    description:
      "Update an existing company''s attributes, name, linked contacts, or linked deals. Note that passing `linkedContactsIds` or `linkedDealsIds` replaces the entire list of associations, so omitted IDs will be removed. The company name cannot be set to an empty string.",
    successDescription: 'Company updated successfully',
  })
  .input(
    type({
      id: type('string'),
      'attributes?': type({}).describe('Attributes for company update'),
      'countryCode?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Country code if phone_number is passed in attributes.'),
      'linkedContactsIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe(
          'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
        ),
      'linkedDealsIds?': type('string[]').describe(
        'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
      ),
      'name?': type('string').describe('Name of company'),
    }),
  )
  .output(CompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
