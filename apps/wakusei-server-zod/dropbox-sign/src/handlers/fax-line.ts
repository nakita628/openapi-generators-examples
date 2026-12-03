import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FaxLineAddUserRequestSchema,
  FaxLineAreaCodeGetResponseSchema,
  FaxLineCreateRequestSchema,
  FaxLineDeleteRequestSchema,
  FaxLineListResponseSchema,
  FaxLineRemoveUserRequestSchema,
  FaxLineResponseSchema,
} from '../components'

export const putFaxLineAddUser = os
  .route({
    method: 'PUT',
    path: '/fax_line/add_user',
    tags: ['Fax Line'],
    summary: 'Add Fax Line User',
    description: 'Grants a user access to the specified Fax Line.',
    successDescription: 'successful operation',
  })
  .input(FaxLineAddUserRequestSchema)
  .output(FaxLineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxLineAreaCodes = os
  .route({
    method: 'GET',
    path: '/fax_line/area_codes',
    tags: ['Fax Line'],
    summary: 'Get Available Fax Line Area Codes',
    description: 'Returns a list of available area codes for a given state/province and city',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      country: z.enum(['CA', 'US', 'UK']).meta({ examples: ['US'] }),
      state: z
        .enum([
          'AK',
          'AL',
          'AR',
          'AZ',
          'CA',
          'CO',
          'CT',
          'DC',
          'DE',
          'FL',
          'GA',
          'HI',
          'IA',
          'ID',
          'IL',
          'IN',
          'KS',
          'KY',
          'LA',
          'MA',
          'MD',
          'ME',
          'MI',
          'MN',
          'MO',
          'MS',
          'MT',
          'NC',
          'ND',
          'NE',
          'NH',
          'NJ',
          'NM',
          'NV',
          'NY',
          'OH',
          'OK',
          'OR',
          'PA',
          'RI',
          'SC',
          'SD',
          'TN',
          'TX',
          'UT',
          'VA',
          'VT',
          'WA',
          'WI',
          'WV',
          'WY',
        ])
        .exactOptional(),
      province: z
        .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NT', 'NS', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
        .exactOptional(),
      city: z.string().exactOptional(),
    }),
  )
  .output(FaxLineAreaCodeGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxLineCreate = os
  .route({
    method: 'POST',
    path: '/fax_line/create',
    tags: ['Fax Line'],
    summary: 'Purchase Fax Line',
    description: 'Purchases a new Fax Line',
    successDescription: 'successful operation',
  })
  .input(FaxLineCreateRequestSchema)
  .output(FaxLineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxLine = os
  .route({
    method: 'GET',
    path: '/fax_line',
    tags: ['Fax Line'],
    summary: 'Get Fax Line',
    description: 'Returns the properties and settings of a Fax Line.',
    successDescription: 'successful operation',
  })
  .input(z.object({ number: z.string().meta({ examples: ['123-123-1234'] }) }))
  .output(FaxLineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFaxLine = os
  .route({
    method: 'DELETE',
    path: '/fax_line',
    tags: ['Fax Line'],
    summary: 'Delete Fax Line',
    description: 'Deletes the specified Fax Line from the subscription.',
    successDescription: 'successful operation',
  })
  .input(FaxLineDeleteRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxLineList = os
  .route({
    method: 'GET',
    path: '/fax_line/list',
    tags: ['Fax Line'],
    summary: 'List Fax Lines',
    description: 'Returns the properties and settings of multiple Fax Lines.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      account_id: z
        .string()
        .meta({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .meta({ examples: [20] })
        .exactOptional(),
      show_team_lines: z.stringbool().exactOptional(),
    }),
  )
  .output(FaxLineListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFaxLineRemoveUser = os
  .route({
    method: 'PUT',
    path: '/fax_line/remove_user',
    tags: ['Fax Line'],
    summary: 'Remove Fax Line Access',
    description: "Removes a user's access to the specified Fax Line",
    successDescription: 'successful operation',
  })
  .input(FaxLineRemoveUserRequestSchema)
  .output(FaxLineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
