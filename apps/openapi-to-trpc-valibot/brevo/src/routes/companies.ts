import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CompanySchema } from '../components'

const t = initTRPC.create()

export const companiesRouter = t.router({
  getCompanies: t.procedure
    .input(
      v.partial(
        v.object({
          'filters[attributes.name]': v.string(),
          linkedContactsIds: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          linkedDealsIds: v.string(),
          modifiedSince: v.string(),
          createdSince: v.string(),
          page: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sort: v.picklist(['asc', 'desc']),
          sortBy: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({ items: v.pipe(v.array(CompanySchema), v.description('List of companies')) }),
        ),
        v.description('List of companies'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanies: t.procedure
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
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesImport: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesLinkUnlinkId: t.procedure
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
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCompaniesId: t.procedure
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
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of company'),
            v.metadata({ examples: ['company'] }),
          ),
        ),
      }),
    )
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
