import { os } from '@orpc/server'
import * as z from 'zod'
import { TaxRatesSchema } from '../components'

export const getTaxRates = os
  .route({
    method: 'GET',
    path: '/TaxRates',
    tags: ['Accounting'],
    summary: 'Retrieves tax rates',
    successDescription: 'Success - return response of type TaxRates array with TaxRates',
  })
  .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
  .output(TaxRatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaxRates = os
  .route({
    method: 'POST',
    path: '/TaxRates',
    tags: ['Accounting'],
    summary: 'Updates tax rates',
    successDescription: 'Success - return response of type TaxRates array updated TaxRate',
  })
  .input(TaxRatesSchema)
  .output(TaxRatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTaxRates = os
  .route({
    method: 'PUT',
    path: '/TaxRates',
    tags: ['Accounting'],
    summary: 'Creates one or more tax rates',
    successDescription: 'Success - return response of type TaxRates array newly created TaxRate',
  })
  .input(TaxRatesSchema)
  .output(TaxRatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaxRatesTaxType = os
  .route({
    method: 'GET',
    path: '/TaxRates/{TaxType}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific tax rate according to given TaxType code',
    successDescription: 'Success - return response of type TaxRates array with one TaxRate',
  })
  .input(z.object({ TaxType: z.string() }))
  .output(TaxRatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
