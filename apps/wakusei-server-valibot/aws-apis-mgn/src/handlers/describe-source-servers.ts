import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
  DescribeSourceServersResponseSchema,
  LifeCycleStatesSchema,
  ReplicationTypesSchema,
} from '../components'

export const postDescribeSourceServers = os
  .route({
    method: 'POST',
    path: '/DescribeSourceServers',
    description: 'Retrieves all SourceServers or multiple SourceServers by ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              applicationIDs: v.intersect([
                DescribeSourceServersRequestApplicationIDsSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by application IDs.'),
                ),
              ]),
              isArchived: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by archived.'),
                ),
              ]),
              lifeCycleStates: v.intersect([
                LifeCycleStatesSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by life cycle states.'),
                ),
              ]),
              replicationTypes: v.intersect([
                ReplicationTypesSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by replication type.'),
                ),
              ]),
              sourceServerIDs: v.intersect([
                DescribeSourceServersRequestFiltersIDsSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by Source Server ID.'),
                ),
              ]),
            }),
          ),
          v.description('Request to filter Source Servers list.'),
        ),
      ),
    }),
  )
  .output(DescribeSourceServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
