import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GrafanaDashboardResponseSchema,
  GrafanaFoldersResponseSchema,
  GrafanaStatusResponseSchema,
} from '../components'

export const getIntegrationsGrafanaStatus = os
  .route({
    method: 'GET',
    path: '/integrations/grafana/status',
    tags: ['Integrations'],
    summary: 'Grafana status',
    successDescription: 'Status',
  })
  .output(GrafanaStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsGrafanaFolders = os
  .route({
    method: 'GET',
    path: '/integrations/grafana/folders',
    tags: ['Integrations'],
    summary: 'Grafana folders',
    successDescription: 'Folders',
  })
  .input(
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(GrafanaFoldersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsGrafanaDashboardsUid = os
  .route({
    method: 'GET',
    path: '/integrations/grafana/dashboards/{uid}',
    tags: ['Integrations'],
    summary: 'Grafana dashboard by UID',
    successDescription: 'Dashboard',
  })
  .input(type({ uid: type('string') }))
  .output(GrafanaDashboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
