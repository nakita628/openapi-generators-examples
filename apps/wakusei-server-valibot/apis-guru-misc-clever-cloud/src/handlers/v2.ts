import { os } from '@orpc/server'
import * as v from 'valibot'

export const postV2ProvidersAddonMatomoResources = os
  .route({
    method: 'POST',
    path: '/v2/providers/addon-matomo/resources',
    tags: ['all'],
    summary: 'Create Matomo addon',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ProvidersAddonMatomoResourcesMatomoId = os
  .route({
    method: 'DELETE',
    path: '/v2/providers/addon-matomo/resources/{matomoId}',
    tags: ['all'],
    summary: 'Delete Matomo addon',
    successStatus: 204,
  })
  .input(v.object({ matomoId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
