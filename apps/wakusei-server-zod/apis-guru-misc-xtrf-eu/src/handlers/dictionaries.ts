import { os } from '@orpc/server'
import * as z from 'zod'
import { TimeDTOSchema } from '../components'

export const getDictionariesActive = os
  .route({
    method: 'GET',
    path: '/dictionaries/active',
    tags: ['Dictionaries'],
    summary: 'Returns active dictionary entities for all types.',
    description: 'Returns active dictionary entities for all types.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDictionariesAll = os
  .route({
    method: 'GET',
    path: '/dictionaries/all',
    tags: ['Dictionaries'],
    summary: 'Returns dictionary entities for all types. Both active and not active ones.',
    description:
      '<div>\n  <p>\n    XTRF holds many user-defined dictionaries (ie. countries).\n    Each dictionary contains a set of values (ie. Poland or Germany).\n    A default value may be defined for a dictionary.\n  </p>\n  <p>\n    Dictionary values are identified using internal identifier which is constant and unique among other values from the same dictionary.\n    Please note that name used in dictionary values is presented in the locale of the current identity.\n    The same dictionary value can have different names, ie. "Poland" for one user, "Polska" for another one.\n  </p>\n  <p>\n    Possible dictionary types with short explanation:\n    <ul>\n      <li>calculationUnit - predefined values of how to calculate the volume of work into the price</li>\n      <li>category - labels to organize data on the platform</li>\n      <li>country - list of countries used on the platform</li>\n      <li>currency - currencies used in financial operations in the system</li>\n      <li>industry - industry sectors which clients specialize in</li>\n      <li>jobType - services offered by a company used in customized workflows</li>\n      <li>language - list of languages and its values used on the platform</li>\n      <li>leadSource - lead/recruitment places where new clients and vendors may be found</li>\n      <li>personDepartment - departments in which contact person may be assigned to</li>\n      <li>personPosition - positions in which user may be associated with</li>\n      <li>province - states and provinces used in various documents on the platform</li>\n      <li>specialization - list of specific qualifications required to perform a specific job in the task, for ex. medical, military</li>\n    </ul>\n  </p>\n</div>',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDictionariesCurrencyIsoCodeExchangeRate = os
  .route({
    method: 'GET',
    path: '/dictionaries/currency/{isoCode}/exchangeRate',
    tags: ['Currency exchange rates'],
    summary: 'Returns currency exchange rates.',
    description: 'Returns currency exchange rates.',
  })
  .input(z.object({ isoCode: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDictionariesCurrencyIsoCodeExchangeRate = os
  .route({
    method: 'POST',
    path: '/dictionaries/currency/{isoCode}/exchangeRate',
    tags: ['Currency exchange rates'],
    summary: 'Adding currency exchange rates.',
    description: 'Adding currency exchange rates via API',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      isoCode: z.string(),
      dateFrom: TimeDTOSchema.exactOptional(),
      exchangeRate: z.string().exactOptional(),
      lastModification: TimeDTOSchema.exactOptional(),
      originDetails: z.string().exactOptional(),
      publicationDate: TimeDTOSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDictionariesTypeActive = os
  .route({
    method: 'GET',
    path: '/dictionaries/{type}/active',
    tags: ['Dictionaries'],
    summary: 'Returns active values from a given dictionary.',
    description: 'Returns active values from a given dictionary.',
  })
  .input(z.object({ type: z.string(), nameEquals: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDictionariesTypeAll = os
  .route({
    method: 'GET',
    path: '/dictionaries/{type}/all',
    tags: ['Dictionaries'],
    summary: 'Returns all values (both active and not active) from a given dictionary.',
    description: 'Returns all values (both active and not active) from a given dictionary.',
  })
  .input(z.object({ type: z.string(), nameEquals: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDictionariesTypeId = os
  .route({
    method: 'GET',
    path: '/dictionaries/{type}/{id}',
    tags: ['Dictionaries'],
    summary: 'Returns specific value from a given dictionary.',
    description: 'Returns specific value from a given dictionary.',
  })
  .input(z.object({ type: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
