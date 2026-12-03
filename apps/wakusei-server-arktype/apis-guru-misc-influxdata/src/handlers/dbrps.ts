import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      orgID: type('string'),
      'id?': type('string'),
      'bucketID?': type('string'),
      'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'db?': type('string'),
      'rp?': type('string'),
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
  .input(type({ dbrpID: type('string'), orgID: type('string') }))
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
  .input(type({ dbrpID: type('string'), orgID: type('string') }))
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
    type({
      dbrpID: type('string'),
      orgID: type('string'),
      'database?': type('string').describe('InfluxDB v1 database'),
      'default?': type('boolean'),
      'links?': LinksSchema,
      'retention_policy?': type('string').describe('InfluxDB v1 retention policy'),
    }),
  )
  .output(DBRPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
