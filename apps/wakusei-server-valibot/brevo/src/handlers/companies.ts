import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filters[attributes.name]': v.optional(v.string()),
      linkedContactsIds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      linkedDealsIds: v.optional(v.string()),
      modifiedSince: v.optional(v.string()),
      createdSince: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      sortBy: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({ items: v.pipe(v.array(CompanySchema), v.description('List of companies')) }),
      ),
      v.description('List of companies'),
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
    v.object({
      attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description('Attributes for company creation'),
          v.metadata({
            examples: [
              {
                domain: 'https://example.com',
                industry: 'Fabric',
                owner: '60e68d60582a3b006f524197',
              },
            ],
          }),
        ),
      ),
      countryCode: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Country code if phone_number is passed in attributes.'),
          v.metadata({ examples: [91] }),
        ),
      ),
      linkedContactsIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Contact ids to be linked with company'),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
      ),
      linkedDealsIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Deal ids to be linked with company'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of company'),
        v.metadata({ examples: ['company'] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Unique company id'),
          v.metadata({ examples: ['61a5cd07ca1347c82306ad06'] }),
        ),
      }),
      v.description('Created company id'),
    ),
  )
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
  .output(
    v.partial(
      v.object({
        processId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the import process'),
          v.metadata({ examples: [50] }),
        ),
      }),
    ),
  )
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
    v.object({
      id: v.string(),
      linkContactIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Contact ids for contacts to be linked with company'),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
      ),
      linkDealsIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Deal ids for deals to be linked with company'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      unlinkContactIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Contact ids for contacts to be unlinked from company'),
          v.metadata({ examples: [[4, 5, 6]] }),
        ),
      ),
      unlinkDealsIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Deal ids for deals to be unlinked from company'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          }),
        ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description('Attributes for company update'),
          v.metadata({
            examples: [
              {
                category: 'label_2',
                date: '2022-05-04T00:00:00+05:30',
                domain: 'xyz',
                industry: 'flipkart',
                number_of_contacts: 1,
                number_of_employees: 100,
                owner: '5b1a17d914b73d35a76ca0c7',
                phone_number: '81718441912',
                revenue: 10000.34222,
              },
            ],
          }),
        ),
      ),
      countryCode: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Country code if phone_number is passed in attributes.'),
          v.metadata({ examples: [91] }),
        ),
      ),
      linkedContactsIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
          ),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
      ),
      linkedDealsIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
          ),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('Name of company'), v.metadata({ examples: ['company'] })),
      ),
    }),
  )
  .output(CompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
