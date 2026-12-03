import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      country: type("'CA' | 'US' | 'UK'"),
      'state?': type.enumerated(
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
      ),
      'province?': type(
        "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NT' | 'NS' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
      ),
      'city?': type('string'),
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
  .input(type({ number: type('string') }))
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
    type({
      'account_id?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'show_team_lines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
