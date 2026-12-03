import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      orgID: z.string(),
      id: z.string().exactOptional(),
      bucketID: z.string().exactOptional(),
      default: z.stringbool().exactOptional(),
      db: z.string().exactOptional(),
      rp: z.string().exactOptional(),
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
  .input(z.object({ dbrpID: z.string(), orgID: z.string() }))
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
  .input(z.object({ dbrpID: z.string(), orgID: z.string() }))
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
    z.object({
      dbrpID: z.string(),
      orgID: z.string(),
      database: z.string().meta({ description: 'InfluxDB v1 database' }).exactOptional(),
      default: z.boolean().exactOptional(),
      links: LinksSchema.exactOptional(),
      retention_policy: z
        .string()
        .meta({ description: 'InfluxDB v1 retention policy' })
        .exactOptional(),
    }),
  )
  .output(DBRPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
