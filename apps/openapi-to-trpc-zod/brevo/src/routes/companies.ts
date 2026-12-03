import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CompanySchema } from '../components'

const t = initTRPC.create()

export const companiesRouter = t.router({
  getCompanies: t.procedure
    .input(
      z.object({
        'filters[attributes.name]': z.string().exactOptional(),
        linkedContactsIds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        linkedDealsIds: z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(CompanySchema).meta({ description: 'List of companies' }).exactOptional(),
        })
        .meta({ description: 'List of companies' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanies: t.procedure
    .input(
      z.object({
        attributes: z
          .object({})
          .meta({
            description: 'Attributes for company creation',
            examples: [
              {
                domain: 'https://example.com',
                industry: 'Fabric',
                owner: '60e68d60582a3b006f524197',
              },
            ],
          })
          .exactOptional(),
        countryCode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Country code if phone_number is passed in attributes.',
            examples: [91],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'Contact ids to be linked with company', examples: [[1, 2, 3]] })
          .exactOptional(),
        linkedDealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids to be linked with company',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of company', examples: ['company'] }),
      }),
    )
    .output(
      z
        .object({
          id: z
            .string()
            .meta({ description: 'Unique company id', examples: ['61a5cd07ca1347c82306ad06'] }),
        })
        .meta({ description: 'Created company id' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesImport: t.procedure
    .output(
      z.object({
        processId: z
          .int()
          .meta({ description: 'The ID of the import process', examples: [50] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesLinkUnlinkId: t.procedure
    .input(
      z.object({
        id: z.string(),
        linkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be linked with company',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        linkDealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals to be linked with company',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        unlinkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be unlinked from company',
            examples: [[4, 5, 6]],
          })
          .exactOptional(),
        unlinkDealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals to be unlinked from company',
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCompaniesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        attributes: z
          .object({})
          .meta({
            description: 'Attributes for company update',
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
          })
          .exactOptional(),
        countryCode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Country code if phone_number is passed in attributes.',
            examples: [91],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        linkedDealsIds: z
          .array(z.string())
          .meta({
            description:
              'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of company', examples: ['company'] })
          .exactOptional(),
      }),
    )
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
