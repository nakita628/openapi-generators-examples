import { os } from '@orpc/server'
import * as v from 'valibot'
import { NetlicensingSchema } from '../components'

export const getProduct = os
  .route({
    method: 'GET',
    path: '/product',
    tags: ['Product'],
    summary: 'List Products',
    description: 'Return a list of all configured Products for the current Vendor',
    successDescription: 'Successful request',
  })
  .output(v.array(NetlicensingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProduct = os
  .route({
    method: 'POST',
    path: '/product',
    tags: ['Product'],
    summary: 'Create Product',
    description: 'Creates a new Product',
    successDescription: 'Successful request',
  })
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductProductNumber = os
  .route({
    method: 'GET',
    path: '/product/{productNumber}',
    tags: ['Product'],
    summary: 'Get Product',
    description: "Return a Product by 'productNumber'",
    successDescription: 'Successful request',
  })
  .input(v.object({ productNumber: v.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProductProductNumber = os
  .route({
    method: 'POST',
    path: '/product/{productNumber}',
    tags: ['Product'],
    summary: 'Update Product',
    description: 'Sets the provided properties to a Product. Return an updated Product',
    successDescription: 'Successful request',
  })
  .input(v.object({ productNumber: v.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProductProductNumber = os
  .route({
    method: 'DELETE',
    path: '/product/{productNumber}',
    tags: ['Product'],
    summary: 'Delete Product',
    description: "Delete a Product by 'number'",
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      productNumber: v.string(),
      forceCascade: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
