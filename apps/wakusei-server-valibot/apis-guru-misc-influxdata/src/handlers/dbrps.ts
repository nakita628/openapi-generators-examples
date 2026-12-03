import { os } from '@orpc/server'
import * as v from 'valibot'
import { DBRPSchema, DBRPsSchema, LinksSchema } from '../components'

export const getDbrps = os
  .route({
    method: 'GET',
    path: '/dbrps',
    tags: ['DBRPs'],
    summary: 'List all database retention policy mappings',
    successDescription: 'A list of all database retention policy mappings',
  })
  .input(
    v.object({
      orgID: v.string(),
      id: v.optional(v.string()),
      bucketID: v.optional(v.string()),
      default: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      db: v.optional(v.string()),
      rp: v.optional(v.string()),
    }),
  )
  .output(DBRPsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbrps = os
  .route({
    method: 'POST',
    path: '/dbrps',
    tags: ['DBRPs'],
    summary: 'Add a database retention policy mapping',
    successStatus: 201,
    successDescription: 'Database retention policy mapping created',
  })
  .input(DBRPSchema)
  .output(DBRPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbrpsDbrpID = os
  .route({
    method: 'GET',
    path: '/dbrps/{dbrpID}',
    tags: ['DBRPs'],
    summary: 'Retrieve a database retention policy mapping',
    successDescription: 'The database retention policy requested',
  })
  .input(v.object({ dbrpID: v.string(), orgID: v.string() }))
  .output(DBRPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbrpsDbrpID = os
  .route({
    method: 'DELETE',
    path: '/dbrps/{dbrpID}',
    tags: ['DBRPs'],
    summary: 'Delete a database retention policy',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(v.object({ dbrpID: v.string(), orgID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDbrpsDbrpID = os
  .route({
    method: 'PATCH',
    path: '/dbrps/{dbrpID}',
    tags: ['DBRPs'],
    summary: 'Update a database retention policy mapping',
    successDescription: 'An updated mapping',
  })
  .input(
    v.object({
      dbrpID: v.string(),
      orgID: v.string(),
      database: v.optional(v.pipe(v.string(), v.description('InfluxDB v1 database'))),
      default: v.optional(v.boolean()),
      links: v.optional(LinksSchema),
      retention_policy: v.optional(
        v.pipe(v.string(), v.description('InfluxDB v1 retention policy')),
      ),
    }),
  )
  .output(DBRPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
