import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CatalogIdStringSchema,
  QueryParameterMapSchema,
  QueryPlanningContextDatabaseNameStringSchema,
  StartQueryPlanningResponseSchema,
  TimestampSchema,
  TransactionIdStringSchema,
} from '../components'

export const postStartQueryPlanning = os
  .route({
    method: 'POST',
    path: '/StartQueryPlanning',
    description:
      '<p>Submits a request to process a query statement.</p> <p>This operation generates work units that can be retrieved with the <code>GetWorkUnits</code> operation as soon as the query state is WORKUNITS_AVAILABLE or FINISHED.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      QueryPlanningContext: z
        .object({
          CatalogId: z
            .intersection(
              CatalogIdStringSchema,
              z
                .any()
                .meta({
                  description:
                    'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
                }),
            )
            .exactOptional(),
          DatabaseName: z
            .intersection(
              QueryPlanningContextDatabaseNameStringSchema,
              z.any().meta({ description: 'The database containing the table.' }),
            )
            .exactOptional(),
          QueryAsOfTime: z
            .intersection(
              TimestampSchema,
              z
                .any()
                .meta({
                  description:
                    'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
                }),
            )
            .exactOptional(),
          QueryParameters: z
            .intersection(
              QueryParameterMapSchema,
              z.any().meta({ description: 'A map consisting of key-value pairs.' }),
            )
            .exactOptional(),
          TransactionId: z
            .intersection(
              TransactionIdStringSchema,
              z
                .any()
                .meta({
                  description:
                    'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A structure containing information about the query plan.' }),
      QueryString: z
        .string()
        .min(1)
        .meta({
          description: 'A PartiQL query statement used as an input to the planner service.',
        }),
    }),
  )
  .output(StartQueryPlanningResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
