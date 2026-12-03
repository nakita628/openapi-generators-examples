import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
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
  .input(v.object({ uid: v.string() }))
  .output(GrafanaDashboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
