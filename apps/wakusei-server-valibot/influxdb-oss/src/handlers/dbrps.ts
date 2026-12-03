import { os } from '@orpc/server'
import * as v from 'valibot'
import { DBRPCreateSchema, DBRPGetSchema, DBRPSchema, DBRPsSchema } from '../components'

export const getDbrps = os
  .route({
    method: 'GET',
    path: '/dbrps',
    tags: ['DBRPs'],
    summary: 'List database retention policy mappings',
    description:
      'Lists database retention policy (DBRP) mappings.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
    successDescription:
      'Success. The response body contains a list of database retention policy mappings.',
  })
  .input(
    v.object({
      orgID: v.optional(v.string()),
      org: v.optional(v.string()),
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
    description:
      'Creates a database retention policy (DBRP) mapping and returns the mapping.\n\nUse this endpoint to add InfluxDB 1.x API compatibility to your\nInfluxDB Cloud or InfluxDB OSS 2.x buckets. Your buckets must contain a\nDBRP mapping in order to query and write using the InfluxDB 1.x API.\nobject.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
    successStatus: 201,
    successDescription:
      'Created. The response body contains the database retention policy mapping.',
  })
  .input(DBRPCreateSchema)
  .output(DBRPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbrpsDbrpID = os
  .route({
    method: 'GET',
    path: '/dbrps/{dbrpID}',
    tags: ['DBRPs'],
    summary: 'Retrieve a database retention policy mapping',
    description:
      'Retrieves the specified retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
    successDescription: 'Success. The response body contains the DBRP mapping.',
  })
  .input(
    v.object({ dbrpID: v.string(), orgID: v.optional(v.string()), org: v.optional(v.string()) }),
  )
  .output(DBRPGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbrpsDbrpID = os
  .route({
    method: 'DELETE',
    path: '/dbrps/{dbrpID}',
    tags: ['DBRPs'],
    summary: 'Delete a database retention policy',
    description:
      'Deletes the specified database retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
    successStatus: 204,
    successDescription: 'Success. The delete is accepted.',
  })
  .input(
    v.object({ dbrpID: v.string(), orgID: v.optional(v.string()), org: v.optional(v.string()) }),
  )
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
      orgID: v.optional(v.string()),
      org: v.optional(v.string()),
      retention_policy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
          ),
        ),
      ),
      default: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
          ),
        ),
      ),
    }),
  )
  .output(DBRPGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
