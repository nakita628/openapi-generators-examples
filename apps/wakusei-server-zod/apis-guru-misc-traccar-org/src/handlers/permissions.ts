import { os } from '@orpc/server'
import { PermissionSchema } from '../components'

export const postPermissions = os
  .route({
    method: 'POST',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'Link an Object to another Object',
  })
  .input(PermissionSchema)
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissions = os
  .route({
    method: 'DELETE',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'Unlink an Object from another Object',
    successStatus: 204,
  })
  .input(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
