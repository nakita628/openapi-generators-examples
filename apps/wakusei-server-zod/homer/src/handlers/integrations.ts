import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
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
  .input(z.object({ uid: z.string() }))
  .output(GrafanaDashboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
