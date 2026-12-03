import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProxy = os
  .route({
    method: 'GET',
    path: '/proxy',
    tags: ['Execute'],
    summary: 'GET',
    description:
      'Proxies a downstream GET request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
    successDescription: 'Ok',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProxy = os
  .route({
    method: 'POST',
    path: '/proxy',
    tags: ['Execute'],
    summary: 'POST',
    description:
      'Proxies a downstream POST request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
    successDescription: 'Ok',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProxy = os
  .route({
    method: 'PUT',
    path: '/proxy',
    tags: ['Execute'],
    summary: 'PUT',
    description:
      'Proxies a downstream PUT request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
    successDescription: 'Ok',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProxy = os
  .route({
    method: 'DELETE',
    path: '/proxy',
    tags: ['Execute'],
    summary: 'DELETE',
    description:
      'Proxies a downstream DELETE request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
    successDescription: 'Ok',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProxy = os
  .route({
    method: 'PATCH',
    path: '/proxy',
    tags: ['Execute'],
    summary: 'PATCH',
    description:
      'Proxies a downstream PATCH request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
    successDescription: 'Ok',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
