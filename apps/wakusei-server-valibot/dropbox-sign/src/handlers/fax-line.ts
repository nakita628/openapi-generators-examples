import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      country: v.pipe(v.picklist(['CA', 'US', 'UK']), v.metadata({ examples: ['US'] })),
      state: v.optional(
        v.picklist([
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
        ]),
      ),
      province: v.optional(
        v.picklist(['AB', 'BC', 'MB', 'NB', 'NL', 'NT', 'NS', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT']),
      ),
      city: v.optional(v.string()),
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
  .input(v.object({ number: v.pipe(v.string(), v.metadata({ examples: ['123-123-1234'] })) }))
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
    v.object({
      account_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] })),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ examples: [20], default: 20 }),
        ),
      ),
      show_team_lines: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
