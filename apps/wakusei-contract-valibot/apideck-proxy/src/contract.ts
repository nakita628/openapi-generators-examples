import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getProxy: oc
    .route({
      method: 'GET',
      path: '/proxy',
      tags: ['Execute'],
      summary: 'GET',
      description:
        'Proxies a downstream GET request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      successDescription: 'Ok',
    })
    .output(v.any()),
  postProxy: oc
    .route({
      method: 'POST',
      path: '/proxy',
      tags: ['Execute'],
      summary: 'POST',
      description:
        'Proxies a downstream POST request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      successDescription: 'Ok',
    })
    .output(v.any()),
  putProxy: oc
    .route({
      method: 'PUT',
      path: '/proxy',
      tags: ['Execute'],
      summary: 'PUT',
      description:
        'Proxies a downstream PUT request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      successDescription: 'Ok',
    })
    .output(v.any()),
  deleteProxy: oc
    .route({
      method: 'DELETE',
      path: '/proxy',
      tags: ['Execute'],
      summary: 'DELETE',
      description:
        'Proxies a downstream DELETE request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      successDescription: 'Ok',
    })
    .output(v.any()),
  patchProxy: oc
    .route({
      method: 'PATCH',
      path: '/proxy',
      tags: ['Execute'],
      summary: 'PATCH',
      description:
        'Proxies a downstream PATCH request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      successDescription: 'Ok',
    })
    .output(v.any()),
}
