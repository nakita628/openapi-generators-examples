import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(NetlicensingSchema))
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
  .input(v.object({ productModuleNumber: v.string() }))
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
  .input(v.object({ productModuleNumber: v.string() }))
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
    v.object({
      productModuleNumber: v.string(),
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
