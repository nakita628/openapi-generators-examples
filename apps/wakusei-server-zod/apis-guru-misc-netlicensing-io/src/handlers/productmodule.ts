import { os } from '@orpc/server'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

export const getProductmodule = os
  .route({
    method: 'GET',
    path: '/productmodule',
    tags: ['Product Module'],
    summary: 'List Product Modules',
    description: 'Return a list of all Product Modules for the current Vendor',
    successDescription: 'Successful request',
  })
  .output(z.array(NetlicensingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProductmodule = os
  .route({
    method: 'POST',
    path: '/productmodule',
    tags: ['Product Module'],
    summary: 'Create Product Module',
    description: 'Creates a new Product Module',
    successDescription: 'Successful request',
  })
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductmoduleProductModuleNumber = os
  .route({
    method: 'GET',
    path: '/productmodule/{productModuleNumber}',
    tags: ['Product Module'],
    summary: 'Get Product Module',
    description: "Return a Product Module by 'productModuleNumber'",
    successDescription: 'Successful request',
  })
  .input(z.object({ productModuleNumber: z.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProductmoduleProductModuleNumber = os
  .route({
    method: 'POST',
    path: '/productmodule/{productModuleNumber}',
    tags: ['Product Module'],
    summary: 'Update Product Module',
    description:
      'Sets the provided properties to a Product Module. Return an updated Product Module',
    successDescription: 'Successful request',
  })
  .input(z.object({ productModuleNumber: z.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProductmoduleProductModuleNumber = os
  .route({
    method: 'DELETE',
    path: '/productmodule/{productModuleNumber}',
    tags: ['Product Module'],
    summary: 'Delete Product Module',
    description: "Delete a Product Module by 'number'",
    successDescription: 'Successful request',
  })
  .input(
    z.object({ productModuleNumber: z.string(), forceCascade: z.stringbool().exactOptional() }),
  )
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
