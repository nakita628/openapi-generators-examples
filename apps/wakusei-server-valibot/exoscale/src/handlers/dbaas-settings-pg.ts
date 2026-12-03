import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDbaasSettingsPg = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-pg',
    tags: ['dbaas'],
    summary: 'Get DBaaS PostgreSQL settings',
    description: 'Get DBaaS PostgreSQL settings',
    successDescription: '200',
  })
  .output(
    v.partial(
      v.object({
        settings: v.partial(
          v.object({
            pg: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('postgresql.conf configuration values'),
            ),
            pglookout: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('PGLookout settings'),
            ),
            pgbouncer: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('PGBouncer connection pooling settings'),
            ),
            timescaledb: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('TimescaleDB extension configuration values'),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
